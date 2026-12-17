const productos = [

  {
    id: 1,
    nombre: "Collares Luxury",
    categoria: "collares",
    material: "plata-nacional",
    precio: 90000,
    imagen: "img/892df6eb-3299-4b3a-9517-a2afef2e58fb.jpg",
    descripcion: "Collares Luxury"
  },
  {
    id: 2,
    nombre: "Cadena Oro Goldfield Italiano 18K — $78.990",
    categoria: "collares",
    material: "oro-goldfit",
    precio: 78990,
    imagen: "img/0ea41cf6-6680-41aa-a4ec-b0c8e9fe80cd.jpg",
    descripcion: "Cadena Oro Goldfield Italiano 18K — $78.990"
  },
  {
    id: 3,
    nombre: "Lote 7 Rosarios Gruesos",
    categoria: "collares",
    material: "plata-nacional",
    precio: 55900,
    imagen: "img/D0E6A2CC-26DE-4066-B197-D7548D776114_AD2D01E2-764E-4E7C-8D49-F84EF1B7F2AA.jpg",
    descripcion: "Lote 7 Rosarios Gruesos"
  },
  {
    id: 4,
    nombre: "Lote de Collares Shiny",
    categoria: "collares",
    material: "plata-nacional",
    precio: 49990,
    imagen: "img/c324f177-3d66-4a53-962f-bb419ad209a3.jpg",
    descripcion: "Lote de Collares Shiny"
  },
  {
    id: 5,
    nombre: "Cadena de Hombre Oro Goldfield 18K",
    categoria: "collares",
    material: "oro-goldfit",
    precio: 45990,
    imagen: "img/36719fe0-465a-4e64-9673-745e306f2f05.jpg",
    descripcion: "Cadena de Hombre Oro Goldfield 18K"
  },
  {
    id: 6,
    nombre: "Lote de Collares Oro Goldfield 18K",
    categoria: "collares",
    material: "oro-goldfit",
    precio: 45990,
    imagen: "img/44e51070-65bb-4d0d-b354-ed667332b343.jpg",
    descripcion: "Lote de Collares Oro Goldfield 18K"
  },
  {
    id: 7,
    nombre: "Lote de Collares Luxury Tennis",
    categoria: "collares",
    material: "plata-nacional",
    precio: 39990,
    imagen: "img/9621b68a-17bc-482e-a43a-39408913e8ee.jpg",
    descripcion: "Lote de Collares Luxury Tennis"
  },
  {
    id: 8,
    nombre: "Lote de Collares Full Pink Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 39990,
    imagen: "img/6e588412-41fa-4f16-9e22-df26b37b8fe6.jpg",
    descripcion: "Lote de Collares Full Pink Plata 925"
  },
  {
    id: 9,
    nombre: "Lote de Collares Coquette",
    categoria: "collares",
    material: "plata-nacional",
    precio: 38990,
    imagen: "img/40cd7fa9-d7be-4edd-8a6e-ee180ba65ff5.jpg",
    descripcion: "Lote de Collares Coquette"
  },
  {
    id: 10,
    nombre: "Lote 5 Rosarios Mixtos",
    categoria: "collares",
    material: "plata-nacional",
    precio: 38990,
    imagen: "img/A8B06D45-2279-4A41-A687-2721F3A53334_98AECA00-4B84-4AFE-B473-CFFF1FF3B11E.jpg",
    descripcion: "Lote 5 Rosarios Mixtos"
  },
  {
    id: 11,
    nombre: "Lote Punto de Luz",
    categoria: "collares",
    material: "plata-nacional",
    precio: 38900,
    imagen: "img/1b616ebb-946b-4484-ae1e-842061c46521.jpg",
    descripcion: "Lote Punto de Luz"
  },
  {
    id: 12,
    nombre: "Lote Collares Clásico Fútbol Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 35990,
    imagen: "img/2b7119a5-d23e-4572-89d4-4a803e69c8d3.jpg",
    descripcion: "Lote Collares Clásico Fútbol Plata 925"
  },
  {
    id: 13,
    nombre: "Lote Animado",
    categoria: "collares",
    material: "plata-nacional",
    precio: 34900,
    imagen: "img/337c5a63-d80c-4e04-b34e-82aec8552ba0.jpg",
    descripcion: "Lote Animado"
  },
  {
    id: 14,
    nombre: "Lote 5 Rosarios Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 34900,
    imagen: "img/00131FC8-306C-4157-B76A-B88D191B414C_EDDBF192-8EE7-404E-AC7A-8E6CEBA567BC.jpg",
    descripcion: "Lote 5 Rosarios Plata 925"
  },
  {
    id: 15,
    nombre: "Lote de Collares Microzircon",
    categoria: "collares",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/3459ca67-c639-4805-aa61-f54dec5913d4.jpg",
    descripcion: "Lote de Collares Microzircon"
  },
  {
    id: 16,
    nombre: "Lote de Collares con Letras",
    categoria: "collares",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/66abf07f-cb28-4479-a247-dd3327f50904.jpg",
    descripcion: "Lote de Collares con Letras"
  },
  {
    id: 17,
    nombre: "Lote 4 Rosarios Largos",
    categoria: "collares",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/997744CF-95B1-42A5-95B7-F73AE5ECE2E9_3269066B-24E2-4304-B442-371B25FA5CB9.jpg",
    descripcion: "Lote 4 Rosarios Largos"
  },
  {
    id: 18,
    nombre: "Lote 6 Rosarios Multicolor Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 28900,
    imagen: "img/363AA6A8-95D2-4D0C-B9D9-88932EC42680_ACAF0FC8-293D-4AF6-B73A-DFAE41CF8F21.jpg",
    descripcion: "Lote 6 Rosarios Multicolor Plata 925"
  },
  {
    id: 19,
    nombre: "Collar de Hombre Oro Goldfield 18K",
    categoria: "collares",
    material: "oro-goldfit",
    precio: 26990,
    imagen: "img/3b8e63df-a76d-4e39-adba-9b6d2ce415b5.jpg",
    descripcion: "Collar de Hombre Oro Goldfield 18K"
  },
  {
    id: 20,
    nombre: "Lote Barbie Pink Collares Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 25990,
    imagen: "img/37a0971d-a915-4d28-a69b-c6b3e15d5b63.jpg",
    descripcion: "Lote Barbie Pink Collares Plata 925"
  },
  {
    id: 21,
    nombre: "Lote de Collares Trébol Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 24990,
    imagen: "img/d9aaa076-8fcf-4dd4-a182-50bc6f024974.jpg",
    descripcion: "Lote de Collares Trébol Plata 925"
  },
  {
    id: 22,
    nombre: "Lote de Collares Pink Dijes Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 24990,
    imagen: "img/ec756e9e-1531-48b7-8ca1-b647814cdf50.jpg",
    descripcion: "Lote de Collares Pink Dijes Plata 925"
  },
  {
    id: 23,
    nombre: "Lote de Collares Blue Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/09fd4653-e52c-41d9-ac70-c4b9645dc596.jpg",
    descripcion: "Lote de Collares Blue Plata 925"
  },
  {
    id: 24,
    nombre: "Lote de Collares Brillant Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/295d00dd-94e3-4781-b7af-2b22363f9d63.jpg",
    descripcion: "Lote de Collares Brillant Plata 925"
  },
  {
    id: 25,
    nombre: "Lote de Collares Pink Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/9c0f7851-a34f-41cc-9c67-cff25771ce08.jpg",
    descripcion: "Lote de Collares Pink Plata 925"
  },
  {
    id: 26,
    nombre: "Lote de Collares Coquette Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 23900,
    imagen: "img/01e9890d-3a29-4e73-a9cf-ed08bd9c7bde.jpg",
    descripcion: "Lote de Collares Coquette Plata 925"
  },
  {
    id: 27,
    nombre: "Lote de Collares Dijes Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 23900,
    imagen: "img/8f3a6741-94f0-4b77-b53e-dc0c21c3caf6.jpg",
    descripcion: "Lote de Collares Dijes Plata 925"
  },
  {
    id: 28,
    nombre: "Lote Collares Queen",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/b0f68968-9422-44ec-a8a4-17d8e883c405.jpg",
    descripcion: "Lote Collares Queen"
  },
  {
    id: 29,
    nombre: "Lote de Collares Green Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/1289de3d-96d6-4248-9977-5410fc4b3a71.jpg",
    descripcion: "Lote de Collares Green Plata 925"
  },
  {
    id: 30,
    nombre: "Lote de Collares Green Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/b42bc9be-d190-41a9-be8d-f2a0ea65f156.jpg",
    descripcion: "Lote de Collares Green Plata 925"
  },
  {
    id: 31,
    nombre: "Lote de Collares Mouse Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/d7392d83-3ed1-48f8-8dd1-fad0ee755404.jpg",
    descripcion: "Lote de Collares Mouse Plata 925"
  },
  {
    id: 32,
    nombre: "Lote de Collares Blue Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/f84049e3-fc6a-42e9-ba12-e5127ed381a7.jpg",
    descripcion: "Lote de Collares Blue Plata 925"
  },
  {
    id: 33,
    nombre: "Lote de Collares Disney",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22900,
    imagen: "img/ae4f2a3e-634c-4bf8-ba8e-5425f1c851f1.jpg",
    descripcion: "Lote de Collares Disney"
  },
  {
    id: 34,
    nombre: "Lote de Collares Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22900,
    imagen: "img/e43b5ba7-1737-4df1-b530-b4faec3d86d1.jpg",
    descripcion: "Lote de Collares Plata 925"
  },
  {
    id: 35,
    nombre: "Lote 4 Rosarios Colores Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 22900,
    imagen: "img/C5D6F0B7-6AFC-4390-A53B-CB58524C5229_B4333BD8-946B-4EC7-92AE-EE1AE4797EE7.jpg",
    descripcion: "Lote 4 Rosarios Colores Plata 925"
  },
  {
    id: 36,
    nombre: "Lote de Collares Dijes Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/0f703418-182b-4bf9-a75c-bd1642502851.jpg",
    descripcion: "Lote de Collares Dijes Plata 925"
  },
  {
    id: 37,
    nombre: "Lote de Collares Figuras Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/a364de3e-7068-4790-a815-595b1c372962.jpg",
    descripcion: "Lote de Collares Figuras Plata 925"
  },
  {
    id: 38,
    nombre: "Lote de Rosarios",
    categoria: "collares",
    material: "plata-nacional",
    precio: 20900,
    imagen: "img/3b669f9f-9375-413e-8fc8-4aacce589d69.jpg",
    descripcion: "Lote de Rosarios"
  },
  {
    id: 39,
    nombre: "Lote Puntos de Luz (6 unidades)",
    categoria: "collares",
    material: "plata-nacional",
    precio: 20000,
    imagen: "img/84f1036a-f760-4288-80ae-622f33b2ce39.jpg",
    descripcion: "Lote Puntos de Luz (6 unidades)"
  },
  {
    id: 40,
    nombre: "Lote de Collares Red",
    categoria: "collares",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/aa9a8328-d795-4593-b85b-50e682dcfd29.jpg",
    descripcion: "Lote de Collares Red"
  },
  {
    id: 41,
    nombre: "Lote de Collares Pink Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/44abb493-9042-4cb0-a16b-cff0893af687.jpg",
    descripcion: "Lote de Collares Pink Plata 925"
  },
  {
    id: 42,
    nombre: "Cadena en Oro Goldfield Italiano 18K",
    categoria: "collares",
    material: "oro-goldfit",
    precio: 17990,
    imagen: "img/ce3e9fe7-c2d0-4d5c-b2da-8134faefb5e8.jpg",
    descripcion: "Cadena en Oro Goldfield Italiano 18K"
  },
  {
    id: 43,
    nombre: "Rosarios Exclusivos",
    categoria: "collares",
    material: "plata-nacional",
    precio: 16990,
    imagen: "img/11b20622-54dd-413e-b93d-771b6fdf11af.jpg",
    descripcion: "Rosarios Exclusivos"
  },
  {
    id: 44,
    nombre: "Lote de Puntos de Luz",
    categoria: "collares",
    material: "plata-nacional",
    precio: 16990,
    imagen: "img/66088338-8d5f-4f2e-99a4-d3e14bf98486.jpg",
    descripcion: "Lote de Puntos de Luz"
  },
  {
    id: 45,
    nombre: "Mini Lote Emprendedor — $14.990",
    categoria: "collares",
    material: "plata-nacional",
    precio: 14990,
    imagen: "img/653aa1e1-0aff-42be-b17d-4f59782585fd.jpg",
    descripcion: "Mini Lote Emprendedor — $14.990"
  },
  {
    id: 46,
    nombre: "Lote Cajita Flash Denarios",
    categoria: "collares",
    material: "oro-goldfit",
    precio: 14990,
    imagen: "img/7c2f9371-abc4-4262-acf0-20162132ba74.jpg",
    descripcion: "Lote Cajita Flash Denarios"
  },
  {
    id: 47,
    nombre: "Lote 2 Rosarios Plata 925",
    categoria: "collares",
    material: "plata-nacional",
    precio: 12500,
    imagen: "img/783AD11E-F08E-4ADD-8663-E73FA8B03D2E_11232986-FA56-4AAE-9170-F1B2216A52B0.jpg",
    descripcion: "Lote 2 Rosarios Plata 925"
  },
  {
    id: 48,
    nombre: "Medio Kilo de Pulseras de Hombre",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 250000,
    imagen: "img/75104235-6655-4495-b71b-e066b284ec42.jpg",
    descripcion: "Medio Kilo de Pulseras de Hombre"
  },
  {
    id: 49,
    nombre: "Super Lote de Pulseras Luxury Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 62990,
    imagen: "img/bf7f3620-2b0e-4167-8310-c249753d260b.jpg",
    descripcion: "Super Lote de Pulseras Luxury Plata 925"
  },
  {
    id: 50,
    nombre: "Lote de Pulseras para Ellos Oro Goldfield 18K",
    categoria: "pulseras",
    material: "oro-goldfit",
    precio: 56990,
    imagen: "img/c6b37b06-4e15-4223-abce-31e4bf1a9e9d.jpg",
    descripcion: "Lote de Pulseras para Ellos Oro Goldfield 18K"
  },
  {
    id: 51,
    nombre: "Lote de Pulseras Hombre Variado",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 54990,
    imagen: "img/367f0e06-b216-48e9-9854-001a9a7c1bcb.jpg",
    descripcion: "Lote de Pulseras Hombre Variado"
  },
  {
    id: 52,
    nombre: "Lote de Pulseras Love Luxury Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 42990,
    imagen: "img/cfbe9ab5-95f8-4527-b32f-5685e3e1caed.jpg",
    descripcion: "Lote de Pulseras Love Luxury Plata 925"
  },
  {
    id: 53,
    nombre: "Lote de Pulseras Surtido Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 40500,
    imagen: "img/463d4815-6019-4332-9fcb-3da86ae1c196.jpg",
    descripcion: "Lote de Pulseras Surtido Plata 925"
  },
  {
    id: 54,
    nombre: "Lote Pulseras de Hombre Oro Goldfield 18K",
    categoria: "pulseras",
    material: "oro-goldfit",
    precio: 39990,
    imagen: "img/ec09b738-52ab-4be3-9cdc-27ff4f856d67.jpg",
    descripcion: "Lote Pulseras de Hombre Oro Goldfield 18K"
  },
  {
    id: 55,
    nombre: "Lote de Pulseras de Hombre Premium",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 38990,
    imagen: "img/176097d9-0ac1-4491-b81c-1c235bf1f030.jpg",
    descripcion: "Lote de Pulseras de Hombre Premium"
  },
  {
    id: 56,
    nombre: "Lote 9 Pulseras de Letras Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 38900,
    imagen: "img/A58C625A-C78E-4AC5-82B8-2B1F506063DC_1CFDBB77-ED7B-4B50-959D-A4F71E45DFE4.jpg",
    descripcion: "Lote 9 Pulseras de Letras Plata 925"
  },
  {
    id: 57,
    nombre: "Lote de Pulseras Brillant",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 37990,
    imagen: "img/af2a6f7a-50ed-491e-823d-1d657d8e8d0b.jpg",
    descripcion: "Lote de Pulseras Brillant"
  },
  {
    id: 58,
    nombre: "Lote Pulseras Variadas Colores Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/bfe91e78-3724-4a92-a412-492d19f5238f.jpg",
    descripcion: "Lote Pulseras Variadas Colores Plata 925"
  },
  {
    id: 59,
    nombre: "Lote Pulseras Exclusivas Colores",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 30900,
    imagen: "img/6b8357bc-1c59-4922-8ef0-e0b66197e7d7.jpg",
    descripcion: "Lote Pulseras Exclusivas Colores"
  },
  {
    id: 60,
    nombre: "Lote Pulseras Cadenas",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 30000,
    imagen: "img/582834b9-e5ed-4c03-8f6f-5f1c15634206.jpg",
    descripcion: "Lote Pulseras Cadenas"
  },
  {
    id: 61,
    nombre: "Lote de Pulseras Microzircon",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 30000,
    imagen: "img/82819987-6d83-45e3-8802-c8fcd89419c7.jpg",
    descripcion: "Lote de Pulseras Microzircon"
  },
  {
    id: 62,
    nombre: "Lote de Pulseras Luxury Ajustables Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 30000,
    imagen: "img/74a4cc12-0d1b-416e-8e54-64595b813116.jpg",
    descripcion: "Lote de Pulseras Luxury Ajustables Plata 925"
  },
  {
    id: 63,
    nombre: "Lote Pulseras Micro Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 29990,
    imagen: "img/7b24f5f3-d9e3-4585-a5e2-7ddff1daf7e5.jpg",
    descripcion: "Lote Pulseras Micro Plata 925"
  },
  {
    id: 64,
    nombre: "Lote Pulseras para Ellos Cordón Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 29990,
    imagen: "img/03dd36b3-a076-4bad-864d-2b75913d09e3.jpg",
    descripcion: "Lote Pulseras para Ellos Cordón Plata 925"
  },
  {
    id: 65,
    nombre: "Lote de Pulseras Oro Goldfield y Plata",
    categoria: "pulseras",
    material: "oro-goldfit",
    precio: 27990,
    imagen: "img/789fe6e2-1325-4e77-bc56-05a3fc934d84.jpg",
    descripcion: "Lote de Pulseras Oro Goldfield y Plata"
  },
  {
    id: 66,
    nombre: "Lote Pulseras de Hombre + Pulsera Oro Goldfield",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 25990,
    imagen: "img/eb2bfdcd-4195-452f-97eb-025cb9d0a90a.jpg",
    descripcion: "Lote Pulseras de Hombre + Pulsera Oro Goldfield"
  },
  {
    id: 67,
    nombre: "Lote Pulseras Full Pink Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 25990,
    imagen: "img/87834058-f462-4554-8d23-e3be91f54bea.jpg",
    descripcion: "Lote Pulseras Full Pink Plata 925"
  },
  {
    id: 68,
    nombre: "Lote Pulseras Cadena Plata",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 25900,
    imagen: "img/9b2aa4b2-34e3-4932-a3ea-689212888d25.jpg",
    descripcion: "Lote Pulseras Cadena Plata"
  },
  {
    id: 69,
    nombre: "Lote de Pulseras Blue Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 25000,
    imagen: "img/3905ec78-5469-4247-8f10-40ce165c4fae.jpg",
    descripcion: "Lote de Pulseras Blue Plata 925"
  },
  {
    id: 70,
    nombre: "Lote de Pulseras Full Micro",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 24990,
    imagen: "img/0ab50e02-9d32-436d-849f-93256b13e863.jpg",
    descripcion: "Lote de Pulseras Full Micro"
  },
  {
    id: 71,
    nombre: "Lote Pulseras Mujer Colores Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 24500,
    imagen: "img/a999f51c-972c-46b8-bbc4-7ab6b3673567.jpg",
    descripcion: "Lote Pulseras Mujer Colores Plata 925"
  },
  {
    id: 72,
    nombre: "Pulseras de Hombre con Pulsera Oro Goldfield",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/4adffb90-9ee1-483d-8e3d-731890660373.jpg",
    descripcion: "Pulseras de Hombre con Pulsera Oro Goldfield"
  },
  {
    id: 73,
    nombre: "Lote Pulseras Black Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 23900,
    imagen: "img/a791a4f8-8d23-49c1-8f08-e4d2d5089b6a.jpg",
    descripcion: "Lote Pulseras Black Plata 925"
  },
  {
    id: 74,
    nombre: "Lote de Pulseras Colores Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/2f82c015-1e52-4ad5-9eb7-b4a631ffbda6.jpg",
    descripcion: "Lote de Pulseras Colores Plata 925"
  },
  {
    id: 75,
    nombre: "Lote de Pulseras Pink Dijes Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/66792631-c2cf-458f-a01b-637f7da9f3eb.jpg",
    descripcion: "Lote de Pulseras Pink Dijes Plata 925"
  },
  {
    id: 76,
    nombre: "Lote de Pulseras Love Lux Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 22000,
    imagen: "img/0718313d-ca27-41fc-b32d-18748d865463.jpg",
    descripcion: "Lote de Pulseras Love Lux Plata 925"
  },
  {
    id: 77,
    nombre: "Lote de Pulseras Rosadas Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/bdca4682-5b14-4b36-ab6b-240194ab91c1.jpg",
    descripcion: "Lote de Pulseras Rosadas Plata 925"
  },
  {
    id: 78,
    nombre: "Lote de Pulseras Corazón Azul Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/fc8138cc-4445-47c8-a4b2-3f0b459bd938.jpg",
    descripcion: "Lote de Pulseras Corazón Azul Plata 925"
  },
  {
    id: 79,
    nombre: "Lote Pulseras Encanto Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/9dba558e-455b-490e-89c0-03be87cf973f.jpg",
    descripcion: "Lote Pulseras Encanto Plata 925"
  },
  {
    id: 80,
    nombre: "Lote de Pulseras Dijes Colores Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 21900,
    imagen: "img/48bf52b1-0b5e-4c29-b135-4cfd832f023e.jpg",
    descripcion: "Lote de Pulseras Dijes Colores Plata 925"
  },
  {
    id: 81,
    nombre: "Lote de Pulseras Pink Figuras Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/82489b99-9e97-4f14-b89b-92de1ea03c8d.jpg",
    descripcion: "Lote de Pulseras Pink Figuras Plata 925"
  },
  {
    id: 82,
    nombre: "Lote de Pulseras Ojo Turco Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/969d3c22-c8a7-4563-92f7-579939e0a4c7.jpg",
    descripcion: "Lote de Pulseras Ojo Turco Plata 925"
  },
  {
    id: 83,
    nombre: "Lote de Pulseras Colorido Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/96a7fdec-64b8-4668-9954-55873f045415.jpg",
    descripcion: "Lote de Pulseras Colorido Plata 925"
  },
  {
    id: 84,
    nombre: "Lote 5 Pulseras con Letras Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 20900,
    imagen: "img/42D2855B-BD02-4B4F-A599-00E4BDDDB0E1_AB98460F-04FA-4075-85D6-430E72F8ADCC.jpg",
    descripcion: "Lote 5 Pulseras con Letras Plata 925"
  },
  {
    id: 85,
    nombre: "Lote de Pulseras Cristal Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 20000,
    imagen: "img/8d1f96c6-e05b-4089-9ea0-5d3fcee0fee0.jpg",
    descripcion: "Lote de Pulseras Cristal Plata 925"
  },
  {
    id: 86,
    nombre: "Lote Pulseras de Hombre Figaro 3mm",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/330d532a-55f6-4695-bab6-4a4e25732679.jpg",
    descripcion: "Lote Pulseras de Hombre Figaro 3mm",
    opciones: [{"etiqueta":"10 unidades","precio":19990},{"etiqueta":"20 unidades","precio":35000}]
  },
  {
    id: 87,
    nombre: "Combi Pololos (2 pulseras + cajas)",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/84242499-fb91-4f4f-a661-f642f4eb0c8d.jpg",
    descripcion: "Combi Pololos (2 pulseras + cajas)"
  },
  {
    id: 88,
    nombre: "Lote de Pulseras Nude Plata 925",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/23d31ed0-cff2-4e5f-a877-f776a784f7e9.jpg",
    descripcion: "Lote de Pulseras Nude Plata 925"
  },
  {
    id: 89,
    nombre: "Lote de Pulseras Oro Goldfield Tulipán",
    categoria: "pulseras",
    material: "oro-goldfit",
    precio: 18000,
    imagen: "img/9afb479a-1d08-4025-b827-3dc6a18ac4a4.jpg",
    descripcion: "Lote de Pulseras Oro Goldfield Tulipán"
  },
  {
    id: 90,
    nombre: "Combi Pololos Gotas (2 pulseras + cajas)",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 17990,
    imagen: "img/8bb5080c-8f99-4e7e-8d43-3836d171e802.jpg",
    descripcion: "Combi Pololos Gotas (2 pulseras + cajas)"
  },
  {
    id: 91,
    nombre: "Oferta para Ellos Pulseras",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 10990,
    imagen: "img/6fcfde65-f65f-4802-9dd2-70f67b6d5fbe.jpg",
    descripcion: "Oferta para Ellos Pulseras"
  },
  {
    id: 92,
    nombre: "Oferta 10 Pulseras Corazon",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/ab26d465-9fff-4eb2-a2cd-7adc82fd8f62.jpg",
    descripcion: "Oferta 10 Pulseras Corazon"
  },
  {
    id: 93,
    nombre: "5 Pulseras Elasticadas (Oferta)",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 9890,
    imagen: "img/26b2801a-e61b-4d52-88d0-d4144785da41.jpg",
    descripcion: "5 Pulseras Elasticadas (Oferta)"
  },
  {
    id: 94,
    nombre: "Pulseras Pandora",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 8900,
    imagen: "img/c3ccc080-9f1f-491b-b79f-e0f6068098a8.jpg",
    descripcion: "Pulseras Pandora",
    opciones: [{"etiqueta":"1 unidad","precio":8900},{"etiqueta":"2 unidades","precio":15900},{"etiqueta":"3 unidades","precio":22900},{"etiqueta":"5 unidades","precio":32900}]
  },
  {
    id: 95,
    nombre: "Mini Lote Emprendedor — $5.990",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 5990,
    imagen: "img/1b3e18b2-e719-4ff2-b576-b9c30118b8d3.jpg",
    descripcion: "Mini Lote Emprendedor — $5.990"
  },
  {
    id: 96,
    nombre: "Pulseras de Protección Plata Italiana",
    categoria: "pulseras",
    material: "plata-italiana",
    precio: 5900,
    imagen: "img/IMG_3676.PNG",
    descripcion: "Pulseras de Protección Plata Italiana"
  },
  {
    id: 97,
    nombre: "Pulsera Ojitos de Colores",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 2660,
    imagen: "img/357febe7-7768-4164-9b01-b070e06d966a.jpg",
    descripcion: "Pulsera Ojitos de Colores"
  },
  {
    id: 98,
    nombre: "Pulsera de Perlas y Cadena",
    categoria: "pulseras",
    material: "plata-nacional",
    precio: 2600,
    imagen: "img/716670a0-4dcf-46cd-9547-a33762736910.jpg",
    descripcion: "Pulsera de Perlas y Cadena"
  },
  {
    id: 99,
    nombre: "Pulsera Cartier 3x1 Plata Italiana 925",
    categoria: "pulseras",
    material: "plata-italiana",
    precio: 0,
    imagen: "img/8E54E911-C1AB-45B6-A6D3-FD29AFEC70D2_2269E398-E69D-4396-984E-9D0D8A9A874F.jpg",
    descripcion: "Pulsera Cartier 3x1 Plata Italiana 925"
  },
  {
    id: 100,
    nombre: "Lote 65 Pares de Aros Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 129990,
    imagen: "img/d234c58c-5317-4bc1-8b67-19583db14add.jpg",
    descripcion: "Lote 65 Pares de Aros Plata 925"
  },
  {
    id: 101,
    nombre: "Super Lote Aritos Pegados (65 Pares) Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 129990,
    imagen: "img/38a4de2f-e42e-4bab-95d6-664370e40419.jpg",
    descripcion: "Super Lote Aritos Pegados (65 Pares) Plata 925"
  },
  {
    id: 102,
    nombre: "Lote Argollas Oro Goldfit Italiano 18K",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 30990,
    imagen: "img/ff73a19d-7170-458e-b81c-c93f7d583041.jpg",
    descripcion: "Lote Argollas Oro Goldfit Italiano 18K"
  },
  {
    id: 103,
    nombre: "Lote de Argollas Oro Goldfield 18K — $29.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 29990,
    imagen: "img/e99d97d4-a5c4-43b0-a016-ed14b512c114.jpg",
    descripcion: "Lote de Argollas Oro Goldfield 18K — $29.990"
  },
  {
    id: 104,
    nombre: "Lote de Argollas Oro Goldfield Ojo",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 28990,
    imagen: "img/5ed23196-2aa7-4580-833e-ac857bad5cb7.jpg",
    descripcion: "Lote de Argollas Oro Goldfield Ojo"
  },
  {
    id: 105,
    nombre: "Lote de Aritos Oro Goldfield 18K — Desde $27.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 27990,
    imagen: "img/2732b30e-ac83-41d3-bcbf-9df3d4929f9d.jpg",
    descripcion: "Lote de Aritos Oro Goldfield 18K — Desde $27.990",
    opciones: [{"etiqueta":"Fila 1","precio":28990},{"etiqueta":"Fila 2","precio":27990},{"etiqueta":"Fila 3","precio":27990},{"etiqueta":"Fila 4","precio":31990}]
  },
  {
    id: 106,
    nombre: "Lote de Aritos Largos y Pegados Oro Goldfield 18K",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 27990,
    imagen: "img/5e983f12-6db2-44fc-b147-30079f1c2ca0.jpg",
    descripcion: "Lote de Aritos Largos y Pegados Oro Goldfield 18K"
  },
  {
    id: 107,
    nombre: "Lote Aritos Largos Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 27990,
    imagen: "img/b2764a30-87cd-4f37-bf8f-fcef5a376a9d.jpg",
    descripcion: "Lote Aritos Largos Plata 925"
  },
  {
    id: 108,
    nombre: "Lote Aros Enroscados Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 27500,
    imagen: "img/6f0589c2-232c-4fdb-b4ed-54fe6190e515.jpg",
    descripcion: "Lote Aros Enroscados Plata 925"
  },
  {
    id: 109,
    nombre: "Lote Argollas + Aros Largos Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 26990,
    imagen: "img/d96128d2-f94f-4417-8a9c-3007c4721546.jpg",
    descripcion: "Lote Argollas + Aros Largos Plata 925"
  },
  {
    id: 110,
    nombre: "Lote de Aritos Oro Goldfield 18K — Desde $25.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 25990,
    imagen: "img/3ed45ec0-5ad7-4536-8fa0-2860f3fdaddb.jpg",
    descripcion: "Lote de Aritos Oro Goldfield 18K — Desde $25.990",
    opciones: [{"etiqueta":"Fila 1","precio":25990},{"etiqueta":"Fila 2","precio":26990},{"etiqueta":"Fila 3","precio":25990},{"etiqueta":"Fila 4","precio":27990}]
  },
  {
    id: 111,
    nombre: "Lote de Argollas Oro Goldfield 18K Corazon — $25.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 25990,
    imagen: "img/bf879a6f-b9c1-453f-8cac-0a2dd7419447.jpg",
    descripcion: "Lote de Argollas Oro Goldfield 18K Corazon — $25.990"
  },
  {
    id: 112,
    nombre: "Lote de Pelotitas Goldfield Italiano 18K",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 24999,
    imagen: "img/e79f4258-cf77-484c-b40a-c582c0728ef4.jpg",
    descripcion: "Lote de Pelotitas Goldfield Italiano 18K"
  },
  {
    id: 113,
    nombre: "Lote de Argollas Oro Goldfield 18K — $24.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 24990,
    imagen: "img/34ff0914-8b7e-4d10-85f3-cc0e8728d936.jpg",
    descripcion: "Lote de Argollas Oro Goldfield 18K — $24.990"
  },
  {
    id: 114,
    nombre: "Lote de Argollas Oro Goldfield 18K Corazon — $24.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 24990,
    imagen: "img/6d4b57b5-dd55-4d70-a466-77ca4b9244bf.jpg",
    descripcion: "Lote de Argollas Oro Goldfield 18K Corazon — $24.990"
  },
  {
    id: 115,
    nombre: "Lote de Aritos Pegados y Argollas Oro Goldfield 18K",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 23990,
    imagen: "img/3fd76fd5-c8fd-4d53-9a7b-0d31a6e34e57.jpg",
    descripcion: "Lote de Aritos Pegados y Argollas Oro Goldfield 18K",
    opciones: [{"etiqueta":"Fila 1","precio":25990},{"etiqueta":"Fila 2","precio":23990},{"etiqueta":"Fila 3","precio":23990},{"etiqueta":"Fila 4","precio":23990}]
  },
  {
    id: 116,
    nombre: "Lote de Argollas Dijes Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/78d89bff-811c-4c15-ae8c-e612057e0b56.jpg",
    descripcion: "Lote de Argollas Dijes Plata 925"
  },
  {
    id: 117,
    nombre: "Lote Argollas Disney Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/7918c951-ec59-4dce-897f-debd2537da92.jpg",
    descripcion: "Lote Argollas Disney Plata 925"
  },
  {
    id: 118,
    nombre: "Lote de Argollas Oro Goldfield 18K — $22.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 22990,
    imagen: "img/51e2cccc-8226-4706-bbbd-a7cc2bf70736.jpg",
    descripcion: "Lote de Argollas Oro Goldfield 18K — $22.990"
  },
  {
    id: 119,
    nombre: "Lote Argollas Variadas Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/3d8469b7-49e6-42f8-85ab-0ca8bbd3a499.jpg",
    descripcion: "Lote Argollas Variadas Plata 925"
  },
  {
    id: 120,
    nombre: "Lote de Aritos Figuras Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/776daa32-22cc-48a8-809a-11105df59b22.jpg",
    descripcion: "Lote de Aritos Figuras Plata 925"
  },
  {
    id: 121,
    nombre: "Lote de Aritos Pink Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/790cf497-2a8a-4412-84e2-c526450555fc.jpg",
    descripcion: "Lote de Aritos Pink Plata 925"
  },
  {
    id: 122,
    nombre: "Lote de Aritos Pegados Flor Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/b7a83c0b-8819-4fe8-890f-ad9a36a61a6a.jpg",
    descripcion: "Lote de Aritos Pegados Flor Plata 925"
  },
  {
    id: 123,
    nombre: "Lote de Aritos Mariposa Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/f00c95e1-319d-4b9e-ad16-603bd63427a6.jpg",
    descripcion: "Lote de Aritos Mariposa Plata 925"
  },
  {
    id: 124,
    nombre: "Lote Aritos Love Coquette Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/d17be98a-72d9-45b9-b33a-069c44d379b0.jpg",
    descripcion: "Lote Aritos Love Coquette Plata 925"
  },
  {
    id: 125,
    nombre: "Lote Aros de Colores (13 pares)",
    categoria: "aros",
    material: "plata-nacional",
    precio: 21900,
    imagen: "img/2be5da24-f1f6-4f79-821f-26d10c6b61de.jpg",
    descripcion: "Lote Aros de Colores (13 pares)"
  },
  {
    id: 126,
    nombre: "Lote de Aritos Pegados Variado",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/61b3ba2c-a1dc-42a3-ba6d-457da02da96c.jpg",
    descripcion: "Lote de Aritos Pegados Variado",
    opciones: [{"etiqueta":"Fila 1","precio":20990},{"etiqueta":"Fila 2","precio":21990},{"etiqueta":"Fila 3","precio":20990},{"etiqueta":"Fila 4","precio":23990}]
  },
  {
    id: 127,
    nombre: "Lote de Argollas y Aros Oro Goldfield 18K",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 20990,
    imagen: "img/a037638b-ec05-4b94-ae74-30be1f0fdcf4.jpg",
    descripcion: "Lote de Argollas y Aros Oro Goldfield 18K"
  },
  {
    id: 128,
    nombre: "Lote de Aros Oro Goldfield 18K Mixto",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 20990,
    imagen: "img/a854490d-eb2b-4c10-8fa3-818f3a96db15.jpg",
    descripcion: "Lote de Aros Oro Goldfield 18K Mixto"
  },
  {
    id: 129,
    nombre: "Lote de Aritos Pegados Figuras Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/375736cf-4ac6-4b83-b69f-72a093d49b4a.jpg",
    descripcion: "Lote de Aritos Pegados Figuras Plata 925"
  },
  {
    id: 130,
    nombre: "Lote de Aritos Esmeralda Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/9e1d7cf4-b86b-4147-8234-ceeda1efc1df.jpg",
    descripcion: "Lote de Aritos Esmeralda Plata 925"
  },
  {
    id: 131,
    nombre: "Lote de Aritos Pegados Variados Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/a5737e2f-2462-4ee2-8215-8908841d53c1.jpg",
    descripcion: "Lote de Aritos Pegados Variados Plata 925"
  },
  {
    id: 132,
    nombre: "Lote de Aritos Pegados Mariposa Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/ece84558-45e8-421f-ab91-b1de3184d85a.jpg",
    descripcion: "Lote de Aritos Pegados Mariposa Plata 925"
  },
  {
    id: 133,
    nombre: "Lote Aritos Pegados Love Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20900,
    imagen: "img/a369a809-068a-43a7-be53-9f66c5aaec61.jpg",
    descripcion: "Lote Aritos Pegados Love Plata 925"
  },
  {
    id: 134,
    nombre: "Aritos Pegados para Ellos o Ellas Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 20000,
    imagen: "img/980e4bf9-d611-4213-8290-be221c0afb41.jpg",
    descripcion: "Aritos Pegados para Ellos o Ellas Plata 925"
  },
  {
    id: 135,
    nombre: "Lote Aros Colores",
    categoria: "aros",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/50090ab2-861c-46d5-8a19-3222026e6ca8.jpg",
    descripcion: "Lote Aros Colores"
  },
  {
    id: 136,
    nombre: "Lote de Aritos Oro Goldfield 18K — Desde $19.990",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 19990,
    imagen: "img/b3925b27-131b-4f93-9421-3725fbdf8783.jpg",
    descripcion: "Lote de Aritos Oro Goldfield 18K — Desde $19.990",
    opciones: [{"etiqueta":"Fila 1","precio":19990},{"etiqueta":"Fila 2","precio":24990},{"etiqueta":"Fila 3","precio":22990},{"etiqueta":"Fila 4","precio":22990}]
  },
  {
    id: 137,
    nombre: "Lote de Aritos Pegados Blanco Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/913506f6-7684-4f52-8ea3-81c06561b4d3.jpg",
    descripcion: "Lote de Aritos Pegados Blanco Plata 925"
  },
  {
    id: 138,
    nombre: "Lote Argollas y Aros Corazón Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/d3821c82-b699-479a-8a8b-40f14217ee6d.jpg",
    descripcion: "Lote Argollas y Aros Corazón Plata 925"
  },
  {
    id: 139,
    nombre: "Lote Aros + Argollas Love Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/f61b99c5-d831-45bd-8c0b-8c0d65e3bee8.jpg",
    descripcion: "Lote Aros + Argollas Love Plata 925"
  },
  {
    id: 140,
    nombre: "Lote de Argollas y Aros Oro Goldfield",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 19500,
    imagen: "img/a2207ca8-b295-4622-a104-9ef05d51d562.jpg",
    descripcion: "Lote de Argollas y Aros Oro Goldfield"
  },
  {
    id: 141,
    nombre: "Lote de Argollas Oro Italiano Goldfield",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 19500,
    imagen: "img/8dcfbf1a-8e04-4239-9d46-4b273b59f9fe.jpg",
    descripcion: "Lote de Argollas Oro Italiano Goldfield"
  },
  {
    id: 142,
    nombre: "Lote de Aritos Pegados — Desde $18.990",
    categoria: "aros",
    material: "plata-nacional",
    precio: 18990,
    imagen: "img/3f82429c-fcf7-4700-bc98-4674557b50a2.jpg",
    descripcion: "Lote de Aritos Pegados — Desde $18.990",
    opciones: [{"etiqueta":"Fila 1","precio":18990},{"etiqueta":"Fila 2","precio":24990},{"etiqueta":"Fila 3","precio":19990},{"etiqueta":"Fila 4","precio":21990}]
  },
  {
    id: 143,
    nombre: "Lote de Aritos Oro Goldfield 18K Pegados",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 17990,
    imagen: "img/ac23c84d-1b53-41c2-bdf0-33378f3f6254.jpg",
    descripcion: "Lote de Aritos Oro Goldfield 18K Pegados"
  },
  {
    id: 144,
    nombre: "Lote de Aritos para Ellos Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 16990,
    imagen: "img/46b1060a-623d-4a0e-a23b-bee9d3d6db43.jpg",
    descripcion: "Lote de Aritos para Ellos Plata 925"
  },
  {
    id: 145,
    nombre: "Lote de Aros Animados Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 14990,
    imagen: "img/ecae13e6-f3ea-46af-ace5-64c86ca2773b.jpg",
    descripcion: "Lote de Aros Animados Plata 925"
  },
  {
    id: 146,
    nombre: "Lote Cajita Flash Aros Oro 18K",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 12500,
    imagen: "img/dddd0a90-6e42-47ec-8f29-f0b22f49ab4f.jpg",
    descripcion: "Lote Cajita Flash Aros Oro 18K"
  },
  {
    id: 147,
    nombre: "Lote de Aritos Pegados Pelotitas",
    categoria: "aros",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/266aff26-3170-4db6-aa6e-aa62de65ece2.jpg",
    descripcion: "Lote de Aritos Pegados Pelotitas"
  },
  {
    id: 148,
    nombre: "Lote de Aros Pegados Cuadrados",
    categoria: "aros",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/bb9e7271-5d7b-4086-a613-9cb87a83bd2d.jpg",
    descripcion: "Lote de Aros Pegados Cuadrados"
  },
  {
    id: 149,
    nombre: "Lote de Aritos Piedras Colores Plata 925",
    categoria: "aros",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/a254f855-b726-4520-9188-e6f3838f97fd.jpg",
    descripcion: "Lote de Aritos Piedras Colores Plata 925"
  },
  {
    id: 150,
    nombre: "Lote Cajita Flash Oro GF",
    categoria: "aros",
    material: "oro-goldfit",
    precio: 6990,
    imagen: "img/077add64-916d-41c5-9ca8-b3af769b567f.jpg",
    descripcion: "Lote Cajita Flash Oro GF"
  },
  {
    id: 151,
    nombre: "Aros Cruz",
    categoria: "aros",
    material: "plata-nacional",
    precio: 6000,
    imagen: "img/f12d98a5-70b3-4d21-bd38-013a5df1d08b.jpg",
    descripcion: "Aros Cruz"
  },
  {
    id: 152,
    nombre: "Oferta Medallones Equipos",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 30000,
    imagen: "img/83dc069b-435e-4ae0-a11e-4d0db9ae3e74.jpg",
    descripcion: "Oferta Medallones Equipos"
  },
  {
    id: 153,
    nombre: "Lote de Colgantes Religiosos",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 23500,
    imagen: "img/9bcdcb47-475f-46ad-b363-9d7950b30662.jpg",
    descripcion: "Lote de Colgantes Religiosos"
  },
  {
    id: 154,
    nombre: "Lote de Cruces",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 21990,
    imagen: "img/00b98d38-6f87-431e-b971-ff05160323cd.jpg",
    descripcion: "Lote de Cruces"
  },
  {
    id: 155,
    nombre: "Lote de Colgantes Pink Plata 925",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 20000,
    imagen: "img/a1d335ab-1aa3-41d6-a48f-274df3f0e6eb.jpg",
    descripcion: "Lote de Colgantes Pink Plata 925"
  },
  {
    id: 156,
    nombre: "Lote Colgantes Nudo de Bruja",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/4855b27c-e6d3-45a4-9709-ebc2b103e8ff.jpg",
    descripcion: "Lote Colgantes Nudo de Bruja"
  },
  {
    id: 157,
    nombre: "Lote de Puntos de Luz Plata 925",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 16990,
    imagen: "img/f67d8d27-85c3-4dd4-81d1-2d88ba3bf029.jpg",
    descripcion: "Lote de Puntos de Luz Plata 925"
  },
  {
    id: 158,
    nombre: "Lote de Colgantes Equipos",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 15990,
    imagen: "img/3fdd73c4-99ad-4b7a-9e39-4a1a8405e60b.jpg",
    descripcion: "Lote de Colgantes Equipos"
  },
  {
    id: 159,
    nombre: "Lote de Colgantes Puntos de Luz",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 14990,
    imagen: "img/40be8d29-8e6e-43cf-8777-f4698c92e5ac.jpg",
    descripcion: "Lote de Colgantes Puntos de Luz"
  },
  {
    id: 160,
    nombre: "Lote Doglover",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 14990,
    imagen: "img/85ce22af-7b1d-448f-9b1a-ff1fbdf3d680.jpg",
    descripcion: "Lote Doglover"
  },
  {
    id: 161,
    nombre: "Lote Perritos",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 12900,
    imagen: "img/2ee659ad-fcbf-4478-857a-dc16e93bb0c4.jpg",
    descripcion: "Lote Perritos"
  },
  {
    id: 162,
    nombre: "Colgantes Barbie",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 10990,
    imagen: "img/c21eafc3-65ed-402b-9b2c-195d7c115acf.jpg",
    descripcion: "Colgantes Barbie"
  },
  {
    id: 163,
    nombre: "3 Colgantes U de Chile",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 10900,
    imagen: "img/CAA5F30F-C304-4227-9BAB-D6430407D381_C1040729-826F-4007-8B61-A481453B075F.jpg",
    descripcion: "3 Colgantes U de Chile"
  },
  {
    id: 164,
    nombre: "Lote 9 Colgantes Plata 925",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 10900,
    imagen: "img/751EC4DB-C775-4ECF-9B5C-07E4B650322F_5E8A73DA-AE8C-402B-A9E5-14E121BBB586.jpg",
    descripcion: "Lote 9 Colgantes Plata 925"
  },
  {
    id: 165,
    nombre: "Remate de Colgantes (13 unidades)",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/19856217-9f49-4af0-bf8d-9c5997d8f071.jpg",
    descripcion: "Remate de Colgantes (13 unidades)"
  },
  {
    id: 166,
    nombre: "Remate de Colgantes (17 unidades) — $10.000",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/3d61a4fe-a504-4eca-bdbd-f3a969e17d37.jpg",
    descripcion: "Remate de Colgantes (17 unidades) — $10.000"
  },
  {
    id: 167,
    nombre: "Remate de Colgantes (14 unidades)",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 10000,
    imagen: "img/eeffdd89-a659-4159-a635-074a02194874.jpg",
    descripcion: "Remate de Colgantes (14 unidades)"
  },
  {
    id: 168,
    nombre: "Lote de Colgantes Mariposas",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 8990,
    imagen: "img/8f5ec56d-e65e-4811-8a61-00e77dc406db.jpg",
    descripcion: "Lote de Colgantes Mariposas"
  },
  {
    id: 169,
    nombre: "20 Colgantes Van Cleef",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 8900,
    imagen: "img/22a58f02-6d78-455b-a5a1-82314a6fb722.jpg",
    descripcion: "20 Colgantes Van Cleef"
  },
  {
    id: 170,
    nombre: "Remate de Colgantes (17 unidades) — $7.900",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 7900,
    imagen: "img/e46065a4-42f0-4448-8ab8-fba81639a281.jpg",
    descripcion: "Remate de Colgantes (17 unidades) — $7.900"
  },
  {
    id: 171,
    nombre: "Lote Económico de Colgantes (3 Niños y 3 Niñas)",
    categoria: "colgantes",
    material: "plata-nacional",
    precio: 5900,
    imagen: "img/EF857D9E-3174-430F-9CFA-A2BEA5E341B3_2B4429B3-A565-427D-9469-6C49845CA1D5.jpg",
    descripcion: "Lote Económico de Colgantes (3 Niños y 3 Niñas)"
  },
  {
    id: 172,
    nombre: "Medio Kilo Mixto (145 productos)",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 320000,
    imagen: "img/039a9d07-a454-47d6-846f-0b41138effce.jpg",
    descripcion: "Medio Kilo Mixto (145 productos)"
  },
  {
    id: 173,
    nombre: "Maleta Super Emprende",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 84990,
    imagen: "img/801d5901-0cd0-41e7-8be0-7c7c24e27e2d.jpg",
    descripcion: "Maleta Super Emprende"
  },
  {
    id: 174,
    nombre: "Maleta Emprendedora Full Pink 30 Productos",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 69990,
    imagen: "img/fbdd76e6-0e2e-4722-81ba-9d922257d909.jpg",
    descripcion: "Maleta Emprendedora Full Pink 30 Productos"
  },
  {
    id: 175,
    nombre: "Lote Conjuntos Nudo de Bruja",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 28990,
    imagen: "img/628cc518-7302-4638-96ec-dc6fcf9c7522.jpg",
    descripcion: "Lote Conjuntos Nudo de Bruja"
  },
  {
    id: 176,
    nombre: "Lote de Conjuntos Red",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 26990,
    imagen: "img/22bd013d-f7a4-442a-93eb-e4853690354b.jpg",
    descripcion: "Lote de Conjuntos Red"
  },
  {
    id: 177,
    nombre: "Lote de Conjuntos Luxury Pink Plata 925",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 26990,
    imagen: "img/80a58963-8c18-471a-ae20-6f1d08244f81.jpg",
    descripcion: "Lote de Conjuntos Luxury Pink Plata 925"
  },
  {
    id: 178,
    nombre: "Lote de Conjuntos",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/1a000bc5-688f-4419-983a-e178d3aca884.jpg",
    descripcion: "Lote de Conjuntos"
  },
  {
    id: 179,
    nombre: "Lote de Conjuntos Pink — $23.990",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/5f00e699-5018-497a-af15-1010d2f789d1.jpg",
    descripcion: "Lote de Conjuntos Pink — $23.990"
  },
  {
    id: 180,
    nombre: "Lote de Conjuntos Dije Plata 925",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/f8256428-2fc4-4fbb-a6ec-3d8873ad0abe.jpg",
    descripcion: "Lote de Conjuntos Dije Plata 925"
  },
  {
    id: 181,
    nombre: "Lote de Conjuntos Colgantes Plata 925",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/88599f14-2038-4bb7-af53-44fc369fc871.jpg",
    descripcion: "Lote de Conjuntos Colgantes Plata 925"
  },
  {
    id: 182,
    nombre: "Lote de Conjuntos Figuras Plata 925",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 23990,
    imagen: "img/9fe95713-56e4-42f1-b9e4-8e0aebc1fd85.jpg",
    descripcion: "Lote de Conjuntos Figuras Plata 925"
  },
  {
    id: 183,
    nombre: "Lote Conjuntos Colgantes",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 22900,
    imagen: "img/9b86bb50-4c7e-43d9-8b50-b585d14d323e.jpg",
    descripcion: "Lote Conjuntos Colgantes"
  },
  {
    id: 184,
    nombre: "Lote de Conjuntos Nudo de Bruja",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 22900,
    imagen: "img/bacbd665-15d4-4953-a15f-381f3f28d6c3.jpg",
    descripcion: "Lote de Conjuntos Nudo de Bruja"
  },
  {
    id: 185,
    nombre: "Lote de Conjuntos Plata 925",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 19900,
    imagen: "img/dbe103be-3ae3-4ca6-bad0-cc5b58073f55.jpg",
    descripcion: "Lote de Conjuntos Plata 925"
  },
  {
    id: 186,
    nombre: "Conjunto Pink Luxury",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 14990,
    imagen: "img/a1566d51-2306-4ff0-bfb3-94cc65e7d84d.jpg",
    descripcion: "Conjunto Pink Luxury"
  },
  {
    id: 187,
    nombre: "Lote Conjuntos Día de la Madre (6 Collares + 6 Colgantes)",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 12900,
    imagen: "img/5644E688-EBE3-4D2E-8CDC-1FB67A65F193_ECA71B20-1D71-418F-AA8F-123E3D4FC07D.jpg",
    descripcion: "Lote Conjuntos Día de la Madre (6 Collares + 6 Colgantes)"
  },
  {
    id: 188,
    nombre: "Lote Inicia Tu Negocio",
    categoria: "conjuntos",
    material: "plata-nacional",
    precio: 5900,
    imagen: "img/1EDD5F1A-858C-49B9-9A56-B0402CB6A98D_4CFB2FE1-474A-44C3-AA94-F24E42AC611F.jpg",
    descripcion: "Lote Inicia Tu Negocio"
  },
  {
    id: 189,
    nombre: "Oferta Anillos",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 69990,
    imagen: "img/41f5bec1-55c7-4bd5-af57-22976158386b.jpg",
    descripcion: "Oferta Anillos",
    opciones: [{"etiqueta":"30 anillos","precio":69990},{"etiqueta":"60 anillos","precio":119990}]
  },
  {
    id: 190,
    nombre: "Lote de Anillos Variado",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 69990,
    imagen: "img/937c2ce0-9b5b-4b10-9807-c3051e514050.jpg",
    descripcion: "Lote de Anillos Variado"
  },
  {
    id: 191,
    nombre: "Lote de Anillos Variados Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 69990,
    imagen: "img/a71c3555-d1d2-4063-87b3-ab30c1ef2de4.jpg",
    descripcion: "Lote de Anillos Variados Plata 925"
  },
  {
    id: 192,
    nombre: "Lote de Anillos Bandeja Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 69990,
    imagen: "img/66b8ebeb-5a1c-4471-981e-33648be93185.jpg",
    descripcion: "Lote de Anillos Bandeja Plata 925"
  },
  {
    id: 193,
    nombre: "Lote de Anillos Bandeja Colores Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 69990,
    imagen: "img/d1311df0-2d0c-4527-8e5a-c137ac09c0dd.jpg",
    descripcion: "Lote de Anillos Bandeja Colores Plata 925"
  },
  {
    id: 194,
    nombre: "Lote de Anillos Luxury Love",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 52990,
    imagen: "img/6a106688-7292-48b8-9e68-76b23a217102.jpg",
    descripcion: "Lote de Anillos Luxury Love"
  },
  {
    id: 195,
    nombre: "Lote de Anillos Esmeralda",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 52990,
    imagen: "img/8e05446a-3a49-41be-90b5-50a492f251d3.jpg",
    descripcion: "Lote de Anillos Esmeralda"
  },
  {
    id: 196,
    nombre: "Lote de Anillos Variados Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 52990,
    imagen: "img/18b05c1a-21dc-4e6a-9365-78337867bd8b.jpg",
    descripcion: "Lote de Anillos Variados Plata 925"
  },
  {
    id: 197,
    nombre: "Lote de Anillos Love Luxury Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 52990,
    imagen: "img/432795cd-fb47-4bc5-bf3a-bf50bd2bf0d6.jpg",
    descripcion: "Lote de Anillos Love Luxury Plata 925"
  },
  {
    id: 198,
    nombre: "Super Lote de Anillos Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 52990,
    imagen: "img/77c8b8dc-9b24-4799-bf57-6afa41995c74.jpg",
    descripcion: "Super Lote de Anillos Plata 925"
  },
  {
    id: 199,
    nombre: "Lote de Anillos Mixto",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 34990,
    imagen: "img/811ad408-b574-45f6-83bd-33f1437f79a2.jpg",
    descripcion: "Lote de Anillos Mixto"
  },
  {
    id: 200,
    nombre: "Lote Anillos Luxury Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 32999,
    imagen: "img/3d5eda02-5046-4ee7-b539-e6ffb5a89c57.jpg",
    descripcion: "Lote Anillos Luxury Plata 925"
  },
  {
    id: 201,
    nombre: "Lote de Anillos Lux Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/1acd7748-63ee-49a0-9879-b5a90156aa69.jpg",
    descripcion: "Lote de Anillos Lux Plata 925"
  },
  {
    id: 202,
    nombre: "Lote de Anillos Luxury Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/f3b77612-f6a0-4ad7-ae51-ce8578ccd1a4.jpg",
    descripcion: "Lote de Anillos Luxury Plata 925"
  },
  {
    id: 203,
    nombre: "Lote Anillos Colorido Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 32990,
    imagen: "img/867aab0f-b83d-45d9-9764-bd46b29bcd4b.jpg",
    descripcion: "Lote Anillos Colorido Plata 925"
  },
  {
    id: 204,
    nombre: "Lote 10 Anillos Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 32900,
    imagen: "img/4F2312D6-7676-4BCC-9947-905D8A9E5153_78ECF96A-6603-4006-A43D-9D9D49F4EBAD.jpg",
    descripcion: "Lote 10 Anillos Plata 925"
  },
  {
    id: 205,
    nombre: "Lote de Anillos Oro Goldfield 18K Variado",
    categoria: "anillos",
    material: "oro-goldfit",
    precio: 29990,
    imagen: "img/af554235-52de-4a50-83e1-c6e4d49c0213.jpg",
    descripcion: "Lote de Anillos Oro Goldfield 18K Variado"
  },
  {
    id: 206,
    nombre: "Lote Anillos Pandora Corazón Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 28990,
    imagen: "img/4d4da314-f4ec-4be0-b4ea-fb99a92ae9e4.jpg",
    descripcion: "Lote Anillos Pandora Corazón Plata 925"
  },
  {
    id: 207,
    nombre: "Lote Anillos Love Lux Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 22990,
    imagen: "img/e372ae35-629b-4b90-826c-473eb8659c06.jpg",
    descripcion: "Lote Anillos Love Lux Plata 925"
  },
  {
    id: 208,
    nombre: "Lote de Anillos Lady",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/02690dd6-847f-4b5d-b8d3-9a50c2b7f9fc.jpg",
    descripcion: "Lote de Anillos Lady"
  },
  {
    id: 209,
    nombre: "Lote de Anillos Azul",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/30c9ad4d-77b8-438f-8293-c335e22abe32.jpg",
    descripcion: "Lote de Anillos Azul"
  },
  {
    id: 210,
    nombre: "Lote de Anillos Oro Goldfield 18K",
    categoria: "anillos",
    material: "oro-goldfit",
    precio: 20990,
    imagen: "img/37b2d62b-ede9-4ad4-ab81-f40460296c64.jpg",
    descripcion: "Lote de Anillos Oro Goldfield 18K",
    opciones: [{"etiqueta":"Columna 1","precio":20990},{"etiqueta":"Columna 2","precio":23990},{"etiqueta":"Columna 3","precio":23990},{"etiqueta":"Columna 4","precio":30990},{"etiqueta":"Columna 5","precio":28990}]
  },
  {
    id: 211,
    nombre: "Lote de Anillos Solitario",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/5cd48422-5660-4a91-81ea-517063bef1c2.jpg",
    descripcion: "Lote de Anillos Solitario"
  },
  {
    id: 212,
    nombre: "Lote de Anillos Pink Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/e08a1d3a-3cec-4a7e-9031-715dbafd7323.jpg",
    descripcion: "Lote de Anillos Pink Plata 925"
  },
  {
    id: 213,
    nombre: "Lote de Anillos Love Red Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/ea83640a-1f3c-4ae9-bfe0-81972c8c1c10.jpg",
    descripcion: "Lote de Anillos Love Red Plata 925"
  },
  {
    id: 214,
    nombre: "Lote de Anillos Corazón Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/f5768875-b58e-45bc-a7f4-3593a4ac0644.jpg",
    descripcion: "Lote de Anillos Corazón Plata 925"
  },
  {
    id: 215,
    nombre: "Lote de Anillos Corazón Colores Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/00fd1a5c-77a8-4894-8e66-1709e8d8e5cc.jpg",
    descripcion: "Lote de Anillos Corazón Colores Plata 925"
  },
  {
    id: 216,
    nombre: "Lote de Anillos Disponibles Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/54eb40a6-df7a-4c4a-a8ca-b63d8e8e25be.jpg",
    descripcion: "Lote de Anillos Disponibles Plata 925"
  },
  {
    id: 217,
    nombre: "Lote de Anillos Disponibles Rojo Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/7fb39b91-b43d-4892-9a64-7999d8352951.jpg",
    descripcion: "Lote de Anillos Disponibles Rojo Plata 925"
  },
  {
    id: 218,
    nombre: "Lote de Anillos Variados Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/c443d9a4-92b6-49ff-8059-992990587558.jpg",
    descripcion: "Lote de Anillos Variados Plata 925"
  },
  {
    id: 219,
    nombre: "Lote de Anillos Colores Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20990,
    imagen: "img/c5be275d-d1cc-4150-9aed-aca38888f3cf.jpg",
    descripcion: "Lote de Anillos Colores Plata 925"
  },
  {
    id: 220,
    nombre: "Lote de Anillos Love Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20900,
    imagen: "img/ff9dcb51-9232-4380-9397-4b484afecf2c.jpg",
    descripcion: "Lote de Anillos Love Plata 925"
  },
  {
    id: 221,
    nombre: "Lote Anillos Flores Colores Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20900,
    imagen: "img/31a9f412-e5d6-417f-8392-954fb42405d4.jpg",
    descripcion: "Lote Anillos Flores Colores Plata 925"
  },
  {
    id: 222,
    nombre: "Lote Anillos Luxury Amarillo Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 20900,
    imagen: "img/33fca9ad-bb22-4cee-9337-7d04231eea83.jpg",
    descripcion: "Lote Anillos Luxury Amarillo Plata 925"
  },
  {
    id: 223,
    nombre: "Lote Anillos Blue Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/1e8bba94-e093-4804-bb63-3ce96c2b5506.jpg",
    descripcion: "Lote Anillos Blue Plata 925"
  },
  {
    id: 224,
    nombre: "Lote Anillos Verde Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/341070c9-0b96-4fe3-b6fb-1c7f5d313b2c.jpg",
    descripcion: "Lote Anillos Verde Plata 925"
  },
  {
    id: 225,
    nombre: "Lote Anillos Rojo Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 19990,
    imagen: "img/ef755233-f2cf-4c5e-850b-4ecadbe101e8.jpg",
    descripcion: "Lote Anillos Rojo Plata 925"
  },
  {
    id: 226,
    nombre: "Anillos de Hombre Plata 925",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 18900,
    imagen: "img/5D501A6E-32F8-4B93-A4C4-7E811FC6C7CB_FBEB3C43-C48B-4000-9647-D3BAB78403CE.jpg",
    descripcion: "Anillos de Hombre Plata 925",
    opciones: [{"etiqueta":"1 unidad","precio":18900},{"etiqueta":"3 unidades","precio":50000},{"etiqueta":"5 unidades","precio":75000},{"etiqueta":"10 unidades","precio":125000}]
  },
  {
    id: 227,
    nombre: "Anillos Ajustables Equipos (2 unidades)",
    categoria: "anillos",
    material: "plata-nacional",
    precio: 9990,
    imagen: "img/A41AF029-B2CA-429B-A8EE-2483846F77E5_5B781B48-550C-4F2B-896D-B1A4216648F7.jpg",
    descripcion: "Anillos Ajustables Equipos (2 unidades)"
  },
  {
    id: 228,
    nombre: "Medio Kilo Surtido de Joyas (129 Productos)",
    categoria: "exhibidores",
    material: "plata-nacional",
    precio: 340000,
    imagen: "img/60fe5392-196a-4a89-87bc-a05c7c75b78c.jpg",
    descripcion: "Medio Kilo Surtido de Joyas (129 Productos)"
  },
  {
    id: 229,
    nombre: "Maleta de Cuero Joyero",
    categoria: "exhibidores",
    material: "plata-nacional",
    precio: 12990,
    imagen: "img/16775931-aab3-45a2-9a84-824d7373ffaa.jpg",
    descripcion: "Maleta de Cuero Joyero"
  },
  {
    id: 230,
    nombre: "Maleta de Cuero Pink Joyero",
    categoria: "exhibidores",
    material: "plata-nacional",
    precio: 12990,
    imagen: "img/e5dc81d2-ac20-4b13-874b-496db8e7287f.jpg",
    descripcion: "Maleta de Cuero Pink Joyero"
  },
  {
    id: 231,
    nombre: "Exhibidor Maleta Mediana",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 12000,
    imagen: "img/3F191541-314B-43A1-A7CC-A727C03CCD9C.jpg",
    descripcion: "Exhibidor Maleta Mediana"
  },
  {
    id: 232,
    nombre: "Gramera 300 Gramos",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 8500,
    imagen: "img/19978DE0-476C-4DB1-A962-0965C6A185B4.jpg",
    descripcion: "Gramera 300 Gramos"
  },
  {
    id: 233,
    nombre: "Cuello Exhibidor de Cuero 18cm",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 8000,
    imagen: "img/34FF7BC6-B67D-4EF9-8BFF-89EF35E63EDF.jpg",
    descripcion: "Cuello Exhibidor de Cuero 18cm"
  },
  {
    id: 234,
    nombre: "Líquido Limpiador de Joyas Silver Shine",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 7000,
    imagen: "img/bc015da0-b680-40a9-93ef-8f6bf4d6f601.jpg",
    descripcion: "Líquido Limpiador de Joyas Silver Shine"
  },
  {
    id: 235,
    nombre: "Maleta Joyero Negra y Rosada",
    categoria: "exhibidores",
    material: "plata-nacional",
    precio: 6990,
    imagen: "img/61d2a361-095f-4dfb-b6e3-d1da804bf884.jpg",
    descripcion: "Maleta Joyero Negra y Rosada"
  },
  {
    id: 236,
    nombre: "Cuello Exhibidor de Terciopelo 25cm",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5900,
    imagen: "img/7C6F6F39-C66B-4C83-A3BC-E301A2E35C61.jpg",
    descripcion: "Cuello Exhibidor de Terciopelo 25cm"
  },
  {
    id: 237,
    nombre: "Exhibidor de Pulseras",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5900,
    imagen: "img/E582907D-A8DD-43CF-85BA-3A0121B63B4B.jpg",
    descripcion: "Exhibidor de Pulseras"
  },
  {
    id: 238,
    nombre: "Exhibidor de Anillos y Aros 21x13cm",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5000,
    imagen: "img/5067D638-10F1-4D7F-9904-D1EF87EF0842.jpg",
    descripcion: "Exhibidor de Anillos y Aros 21x13cm"
  },
  {
    id: 239,
    nombre: "Medidor de Anillos",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5000,
    imagen: "img/6C217B0D-183D-44E7-A75E-C70A0DB2DB66.jpg",
    descripcion: "Medidor de Anillos"
  },
  {
    id: 240,
    nombre: "Paños de Pulir Alta Calidad (12 unidades)",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5000,
    imagen: "img/6DB22004-301F-4EB3-B7E7-E60600581D6F.jpg",
    descripcion: "Paños de Pulir Alta Calidad (12 unidades)"
  },
  {
    id: 241,
    nombre: "Exhibidores de Anillos y Aros",
    categoria: "exhibidores",
    material: "plata-nacional",
    precio: 5000,
    imagen: "img/7fb46609-b59a-4a07-b8af-e3822e3f6a29.jpg",
    descripcion: "Exhibidores de Anillos y Aros"
  },
  {
    id: 242,
    nombre: "Exhibidor de Aros y Conjuntos",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5000,
    imagen: "img/9EBBA6AE-9B95-47B0-920D-B4CE74011CF2.jpg",
    descripcion: "Exhibidor de Aros y Conjuntos"
  },
  {
    id: 243,
    nombre: "Medidor de Dedos",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5000,
    imagen: "img/C535DC7D-274D-40C3-AA6E-1C11E0A4000A.jpg",
    descripcion: "Medidor de Dedos"
  },
  {
    id: 244,
    nombre: "Bolsas de Organza (50 unidades)",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 5000,
    imagen: "img/CEC72ED4-6576-4E84-AFE2-F206F6A5A0AD.jpg",
    descripcion: "Bolsas de Organza (50 unidades)"
  },
  {
    id: 245,
    nombre: "Exhibidor Mini Joyero",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 3000,
    imagen: "img/03E2357D-6181-4E68-8598-3F74418C5C60.jpg",
    descripcion: "Exhibidor Mini Joyero"
  },
  {
    id: 246,
    nombre: "Etiquetas de Precio (100 unidades)",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 3000,
    imagen: "img/51CEC53F-E671-4DF4-82BE-45C7264109DF.jpg",
    descripcion: "Etiquetas de Precio (100 unidades)"
  },
  {
    id: 247,
    nombre: "Mini Joyeros de Colores",
    categoria: "exhibidores",
    material: "plata-nacional",
    precio: 3000,
    imagen: "img/04582fef-5f88-4f76-8926-14d280a216c0.jpg",
    descripcion: "Mini Joyeros de Colores",
    opciones: [{"etiqueta":"1 unidad","precio":3000},{"etiqueta":"2 unidades","precio":5000}]
  },
  {
    id: 248,
    nombre: "Exhibidor Aros Pegados",
    categoria: "exhibidores",
    material: "accesorio",
    precio: 1500,
    imagen: "img/AF02EB76-F206-431D-8EF2-789CD46B3D77.jpg",
    descripcion: "Exhibidor Aros Pegados"
  }

];

// Exportar para Node.js (APIs de Vercel) sin romper el navegador
if (typeof module !== 'undefined' && module.exports) {
  module.exports = productos;
}
