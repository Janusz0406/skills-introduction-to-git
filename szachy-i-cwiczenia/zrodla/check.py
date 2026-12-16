# Sprawdza, czy każda pozycja z mates.json jest poprawna i ma mat w 1 ruchu.
import chess, json, os
M = {'K': 'K', 'H': 'Q', 'W': 'R', 'G': 'B', 'S': 'N', 'p': 'P'}
for p in json.load(open(os.path.join(os.path.dirname(__file__), 'mates.json'))):
    bd = chess.Board(None)
    for white, s in ((True, p['w']), (False, p['b'])):
        for t in s.split():
            sym = M[t[0]] if white else M[t[0]].lower()
            bd.set_piece_at(chess.parse_square(t[1:]), chess.Piece.from_symbol(sym))
    bd.turn = chess.WHITE
    mates = []
    for mv in bd.legal_moves:
        san = bd.san(mv); bd.push(mv)
        if bd.is_checkmate(): mates.append(san)
        bd.pop()
    print(p['n'], 'OK' if bd.is_valid() and mates else 'BŁĄD', mates)
