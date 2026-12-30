# Meseriasi.ro Marketplace

## Problema
În România 2026 există deficit major de meseriași: electricieni, instalatori, zidari, sudori. 
- ANOFM: mii de posturi vacante.
- Salarii ~5500 RON net, dar oameni calificați pleacă sau nu se formează.
- Cerere >> ofertă în construcții, renovări, întreținere.

## Soluția
Platformă simplă de matching: clienți postează cereri, meseriași verificați răspund.
- Comision 12-15% pe job.
- Verificare meseriași (certificări, referințe).
- Focus pe orașe: București, Cluj, Timișoara, Iași.

## Arhitectură
- Next.js 14 (App Router) - clean, SSR, easy deploy.
- Standalone output pentru Docker.
- Date demo hardcoded (în producție: Postgres + Prisma).
- KISS: fără overengineering. Adaugi auth, payments când ai trafic.

## Deploy rapid
```bash
docker-compose up --build
```
Sau Vercel: `vercel deploy`.

## Plan de acțiune (start în 2 săptămâni)
1. **Săptămâna 1**: 
   - Deploy pe Vercel/Railway.
   - Adaugă 10-20 meseriași reali (Facebook groups, OLX, recomandări).
   - Landing + form funcțional (email notificare cu Resend/SendGrid).
2. **Săptămâna 2**: 
   - Promovează pe Facebook/Instagram local + grupuri de renovări.
   - Primele 5-10 joburi manual (tu faci matching).
   - Colectează feedback, adaugă reviews.
3. **Luna 1-3**:
   - Comision pe joburi reușite.
   - Extinde în 2-3 orașe.
   - Adaugă payments (Stripe) și verificare automată.
4. **Profit**: 
   - 100 joburi/lună × 300 RON mediu × 15% = 4500 RON.
   - Scalabil cu mai multe orașe.

## Următorii pași tehnici
- [ ] API real `/api/book` cu email.
- [ ] Auth pentru meseriași (Clerk sau simple).
- [ ] Database (Supabase free tier).
- [ ] Mobile responsive (deja e).

Păstrează-l simplu. Rezolvă problema reală. Fă bani.
