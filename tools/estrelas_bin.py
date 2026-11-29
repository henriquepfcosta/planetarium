# Gera estrelas-8.json e estrelas-12.json a partir de d3-celestial/data/stars.14.json
# uso: python3 tools/estrelas_bin.py caminho/stars.14.json pasta_de_saida
import json, math, struct, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src))['features']
def pack(lst, fn):
    b = bytearray()
    for f in lst:
        ra, de = f['geometry']['coordinates']; m = f['properties']['mag']
        try: bv = float(f['properties']['bv'])
        except: bv = 0.6
        r, dd = math.radians(ra), math.radians(de)
        v = [math.cos(dd)*math.cos(r), math.cos(dd)*math.sin(r), math.sin(dd)]
        b += struct.pack('<hhhbb', *[max(-32767, min(32767, round(x*32767))) for x in v],
                         max(-127, min(127, round((m-1.5)*10))), max(-127, min(127, round(max(-0.5, min(2.5, bv))*50))))
    import base64
    json.dump({'formato': 'registros de 8 bytes: vetor unitario 3xint16, (mag-1.5)*10 int8, B-V*50 int8; little-endian; base64', 'n': len(lst), 'b64': base64.b64encode(bytes(b)).decode()}, open(fn, 'w')); print(fn, len(lst), len(b))
d1 = sorted([f for f in d if 6 < f['properties']['mag'] <= 8], key=lambda f: f['properties']['mag'])
d2 = sorted([f for f in d if f['properties']['mag'] > 8], key=lambda f: f['properties']['mag'])
pack(d1, out + '/estrelas-8.json'); pack(d2, out + '/estrelas-12.json')
