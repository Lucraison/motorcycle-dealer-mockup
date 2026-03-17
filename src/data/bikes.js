export const bikes = [
  { id: 1,  merk: 'Honda',    model: 'Forza 125 ABS',         jaar: 2022, km: 8200,  prijs: 4250,  type: 'scooter',   rijbewijs: 'A1', img: 'https://dirkvanmol.be/wp-content/uploads/2026/02/1000041118-wpcf_300x400.jpg' },
  { id: 2,  merk: 'Honda',    model: 'CB 1300',               jaar: 2019, km: 24000, prijs: 4750,  type: 'naked',     rijbewijs: 'A',  img: 'https://dirkvanmol.be/wp-content/uploads/2025/12/IMG_2694-wpcf_300x225.jpg' },
  { id: 3,  merk: 'Honda',    model: 'ADV 350 ABS',           jaar: 2023, km: 3100,  prijs: 5200,  type: 'scooter',   rijbewijs: 'A2', img: 'https://dirkvanmol.be/wp-content/uploads/2026/03/IMG_3869-wpcf_300x225.jpeg' },
  { id: 4,  merk: 'Honda',    model: 'Transalp 750 ABS',      jaar: 2023, km: 5800,  prijs: 9150,  type: 'adventure', rijbewijs: 'A',  img: 'https://dirkvanmol.be/wp-content/uploads/2026/03/IMG_3929-wpcf_300x225.jpeg' },
  { id: 5,  merk: 'Honda',    model: 'NT 1100 DCT ABS',       jaar: 2022, km: 12000, prijs: 11900, type: 'tourer',    rijbewijs: 'A',  img: 'https://dirkvanmol.be/wp-content/uploads/2026/02/IMG_3580-wpcf_300x225.jpeg' },
  { id: 6,  merk: 'Honda',    model: 'CBR 929',               jaar: 2001, km: 38000, prijs: 5350,  type: 'sport',     rijbewijs: 'A',  img: 'https://dirkvanmol.be/wp-content/uploads/2026/03/IMG_3976-wpcf_300x225.jpeg' },
  { id: 7,  merk: 'Honda',    model: 'CB 1000 Hornet SP',     jaar: 2024, km: 1200,  prijs: 12200, type: 'naked',     rijbewijs: 'A',  img: 'https://dirkvanmol.be/wp-content/uploads/2026/02/IMG_3504-wpcf_300x225.jpeg' },
  { id: 8,  merk: 'Honda',    model: 'NC 750x DCT ABS',       jaar: 2021, km: 14500, prijs: 5850,  type: 'adventure', rijbewijs: 'A',  img: 'https://dirkvanmol.be/wp-content/uploads/2026/03/IMG_3885-wpcf_300x225.jpeg' },
  { id: 9,  merk: 'Honda',    model: 'NC 750x DCT Automatic', jaar: 2023, km: 9300,  prijs: 7990,  type: 'adventure', rijbewijs: 'A',  img: 'https://picsum.photos/seed/bike9/600/400' },
  { id: 10, merk: 'Honda',    model: 'NC 700s ABS',           jaar: 2014, km: 42000, prijs: 3850,  type: 'naked',     rijbewijs: 'A2', img: 'https://picsum.photos/seed/bike10/600/400' },
  { id: 11, merk: 'Aprilia',  model: 'Tuono 125 ABS',         jaar: 2023, km: 4200,  prijs: 4100,  type: 'naked',     rijbewijs: 'A1', img: 'https://picsum.photos/seed/bike11/600/400' },
  { id: 12, merk: 'Kawasaki', model: 'ZX-4RR ABS',           jaar: 2024, km: 800,   prijs: 13500, type: 'sport',     rijbewijs: 'A',  img: 'https://picsum.photos/seed/bike12/600/400' },
  { id: 13, merk: 'Yamaha',   model: 'Tracer 900 GT',         jaar: 2021, km: 18000, prijs: 9800,  type: 'tourer',    rijbewijs: 'A',  img: 'https://picsum.photos/seed/bike13/600/400' },
  { id: 14, merk: 'Kawasaki', model: 'Z 900',                 jaar: 2022, km: 7600,  prijs: 9200,  type: 'naked',     rijbewijs: 'A',  img: 'https://picsum.photos/seed/bike14/600/400' },
  { id: 15, merk: 'Yamaha',   model: 'MT-07 ABS',             jaar: 2023, km: 3400,  prijs: 8500,  type: 'naked',     rijbewijs: 'A',  img: 'https://picsum.photos/seed/bike15/600/400' },
]

export const merken    = [...new Set(bikes.map(b => b.merk))]
export const types     = [...new Set(bikes.map(b => b.type))]
export const rijbewijzen = ['A1', 'A2', 'A']
export const MAX_PRIJS = 15000
