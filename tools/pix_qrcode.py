# Gera o "Pix copia e cola" (BR Code estático, sem valor) e o QR Code em SVG, sem bibliotecas externas.
# uso: python3 tools/pix_qrcode.py CHAVE NOME CIDADE saida.svg
import sys

# ---------- BR Code (EMV) ----------
def crc16(s):
    c = 0xFFFF
    for b in s.encode("utf-8"):
        c ^= b << 8
        for _ in range(8):
            c = ((c << 1) ^ 0x1021) if c & 0x8000 else c << 1
            c &= 0xFFFF
    return "%04X" % c

def campo(i, v):
    return f"{i}{len(v.encode('utf-8')):02d}{v}"

def brcode(chave, nome, cidade):
    p = (campo("00", "01") + campo("26", campo("00", "br.gov.bcb.pix") + campo("01", chave)) +
         campo("52", "0000") + campo("53", "986") + campo("58", "BR") +
         campo("59", nome[:25]) + campo("60", cidade[:15]) + campo("62", campo("05", "***")) + "6304")
    return p + crc16(p)

# ---------- QR Code (modo byte, correção M, versões 1–10) ----------
ECC_M = [None, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26]
BLK_M = [None, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5]
ALIGN = [None, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]]

def raw_modules(v):
    r = (16 * v + 128) * v + 64
    if v >= 2:
        n = v // 7 + 2
        r -= (25 * n - 10) * n - 55
        if v >= 7:
            r -= 36
    return r

def data_cw(v):
    return raw_modules(v) // 8 - ECC_M[v] * BLK_M[v]

def gf_mul(x, y):
    z = 0
    for i in range(7, -1, -1):
        z = (z << 1) ^ ((z >> 7) * 0x11D)
        z ^= ((y >> i) & 1) * x
    return z & 0xFF

def rs_divisor(d):
    r = [0] * (d - 1) + [1]
    root = 1
    for _ in range(d):
        for j in range(d):
            r[j] = gf_mul(r[j], root)
            if j + 1 < d:
                r[j] ^= r[j + 1]
        root = gf_mul(root, 0x02)
    return r

def rs_rem(data, div):
    r = [0] * len(div)
    for b in data:
        f = b ^ r.pop(0)
        r.append(0)
        for i, c in enumerate(div):
            r[i] ^= gf_mul(c, f)
    return r

def encode(text):
    data = text.encode("utf-8")
    for v in range(1, 11):
        cc = 8 if v < 10 else 16
        if 4 + cc + 8 * len(data) <= data_cw(v) * 8:
            break
    else:
        raise ValueError("texto grande demais")
    bits = []
    put = lambda val, n: bits.extend((val >> i) & 1 for i in range(n - 1, -1, -1))
    put(4, 4); put(len(data), cc)
    for b in data:
        put(b, 8)
    cap = data_cw(v) * 8
    put(0, min(4, cap - len(bits)))
    put(0, (-len(bits)) % 8)
    pad = 0xEC
    while len(bits) < cap:
        put(pad, 8); pad ^= 0xEC ^ 0x11
    cws = [int("".join(map(str, bits[i:i + 8])), 2) for i in range(0, len(bits), 8)]
    # blocos e correção de erros
    nb, ecl = BLK_M[v], ECC_M[v]
    raw = raw_modules(v) // 8
    nshort = nb - raw % nb
    slen = raw // nb
    div = rs_divisor(ecl)
    blocks, k = [], 0
    for i in range(nb):
        dl = slen - ecl + (0 if i < nshort else 1)
        dat = cws[k:k + dl]; k += dl
        ecc = rs_rem(dat, div)
        if i < nshort:
            dat = dat + [None]
        blocks.append(dat + ecc)
    out = []
    for i in range(len(blocks[0])):
        for j, b in enumerate(blocks):
            if i != slen - ecl or j >= nshort:
                out.append(b[i])
    return v, out

def make(text):
    v, cw = encode(text)
    n = v * 4 + 17
    M = [[False] * n for _ in range(n)]
    F = [[False] * n for _ in range(n)]
    def fset(x, y, d):
        M[y][x] = d; F[y][x] = True
    for i in range(n):
        fset(6, i, i % 2 == 0); fset(i, 6, i % 2 == 0)
    def finder(cx, cy):
        for dy in range(-4, 5):
            for dx in range(-4, 5):
                x, y = cx + dx, cy + dy
                if 0 <= x < n and 0 <= y < n:
                    d = max(abs(dx), abs(dy))
                    fset(x, y, d not in (2, 4))
    finder(3, 3); finder(n - 4, 3); finder(3, n - 4)
    al = ALIGN[v]
    for i, a in enumerate(al):
        for j, b in enumerate(al):
            if (i == 0 and j == 0) or (i == 0 and j == len(al) - 1) or (i == len(al) - 1 and j == 0):
                continue
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    fset(a + dx, b + dy, max(abs(dx), abs(dy)) != 1)
    def fmt(mask):
        d = (0 << 3) | mask  # nível M = 00
        r = d
        for _ in range(10):
            r = (r << 1) ^ ((r >> 9) * 0x537)
        bitsf = (d << 10 | r) ^ 0x5412
        g = lambda i: (bitsf >> i) & 1 == 1
        for i in range(6): fset(8, i, g(i))
        fset(8, 7, g(6)); fset(8, 8, g(7)); fset(7, 8, g(8))
        for i in range(9, 15): fset(14 - i, 8, g(i))
        for i in range(8): fset(n - 1 - i, 8, g(i))
        for i in range(8, 15): fset(8, n - 15 + i, g(i))
        fset(8, n - 8, True)
    fmt(0)
    if v >= 7:
        r = v
        for _ in range(12):
            r = (r << 1) ^ ((r >> 11) * 0x1F25)
        vb = v << 12 | r
        for i in range(18):
            bit = (vb >> i) & 1 == 1
            a, b = n - 11 + i % 3, i // 3
            fset(a, b, bit); fset(b, a, bit)
    # dados em zigue-zague
    i, right = 0, n - 1
    total = len(cw) * 8
    while right >= 1:
        if right == 6:
            right = 5
        for vert in range(n):
            for j in range(2):
                x = right - j
                up = ((right + 1) & 2) == 0
                y = n - 1 - vert if up else vert
                if not F[y][x] and i < total:
                    M[y][x] = (cw[i >> 3] >> (7 - (i & 7))) & 1 == 1
                    i += 1
        right -= 2
    MASKS = [lambda x, y: (x + y) % 2 == 0, lambda x, y: y % 2 == 0, lambda x, y: x % 3 == 0,
             lambda x, y: (x + y) % 3 == 0, lambda x, y: (x // 3 + y // 2) % 2 == 0,
             lambda x, y: x * y % 2 + x * y % 3 == 0, lambda x, y: (x * y % 2 + x * y % 3) % 2 == 0,
             lambda x, y: ((x + y) % 2 + x * y % 3) % 2 == 0]
    def apply(m):
        for y in range(n):
            for x in range(n):
                if not F[y][x] and MASKS[m](x, y):
                    M[y][x] = not M[y][x]
    def penalty():
        p = 0
        lines = M + [list(c) for c in zip(*M)]
        for ln in lines:
            run = 1
            for k in range(1, n + 1):
                if k < n and ln[k] == ln[k - 1]:
                    run += 1
                else:
                    if run >= 5: p += run - 2
                    run = 1
            s = "".join("1" if c else "0" for c in ln)
            p += 40 * (s.count("10111010000") + s.count("00001011101"))
        for y in range(n - 1):
            for x in range(n - 1):
                c = M[y][x]
                if c == M[y][x + 1] == M[y + 1][x] == M[y + 1][x + 1]:
                    p += 3
        dark = sum(sum(r) for r in M)
        k = abs(dark * 20 - n * n * 10) // (n * n)
        return p + k * 10
    best, bp = 0, None
    for m in range(8):
        apply(m); fmt(m)
        pe = penalty()
        if bp is None or pe < bp:
            best, bp = m, pe
        apply(m)
    apply(best); fmt(best)
    return M

def svg(M, cor="#0b1a33", borda=4):
    n = len(M) + 2 * borda
    rs = "".join(f'<rect x="{x + borda}" y="{y + borda}" width="1" height="1"/>' for y, r in enumerate(M) for x, c in enumerate(r) if c)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
            f'<rect width="{n}" height="{n}" fill="#fff"/><g fill="{cor}">{rs}</g></svg>')

if __name__ == "__main__":
    teste = "00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***6304"
    assert crc16(teste) == "1D3D", crc16(teste)
    chave, nome, cidade, saida = sys.argv[1:5]
    p = brcode(chave, nome, cidade)
    open(saida, "w").write(svg(make(p)))
    print(p)
