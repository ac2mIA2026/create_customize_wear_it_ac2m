/*
  Données du catalogue ac2m Textile
  ---------------------------------
  products : un objet par modèle.
    sku, model, sub (sous-titre), type (hoodie | crew | capri | zip | tee | polo),
    fabric (jersey | double | fleece | terry), gsm, comp, sizes ("S à 3XL"),
    feat (détails), colors : [code, nom, couleur hex].

  Champs optionnels pour vos vraies images (voir README) :
    photos  : { "default": "assets/photos/bondi.jpg", "134": "assets/photos/bondi-marine.jpg" }
    mockups : { "134": { "front": "assets/maquettes/bondi-marine-face.png", "back": "assets/maquettes/bondi-marine-dos.png" } }
    zones   : { "face": { "cx": 300, "top": 214 }, "pg": { "cx": 374, "top": 214 }, "md": { "a": [148,214], "b": [100,548] } }

  placements : emplacements et techniques de marquage (repris de la fiche Bondi).
    techs : [nom, famille, format, largeur mm, hauteur mm, nb couleurs max (0 = quadri), nom fournisseur]
*/
window.AC2M_DATA = {
  "products": [
    {
      "sku": "ASW001",
      "model": "Bondi U",
      "sub": "Sweat à capuche unisexe",
      "type": "hoodie",
      "fabric": "fleece",
      "gsm": 300,
      "comp": "85 % coton bio peigné, 15 % polyester recyclé",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Capuche doublée deux panneaux, cordons plats assortis réglables",
        "Poche kangourou aux coins renforcés",
        "Bord-côtes 1x1 aux poignets et à la taille, résistants à la déformation",
        "Ruban chevron renforcé à l’intérieur du col",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "164",
          "Bleu pastel",
          "#90acc3"
        ],
        [
          "119",
          "Vert clair",
          "#c6efde"
        ],
        [
          "123",
          "Gris clair",
          "#cccccc"
        ],
        [
          "159",
          "Vert pastel",
          "#d0e6d3"
        ],
        [
          "131",
          "Beige",
          "#ddc9af"
        ],
        [
          "102",
          "Rose",
          "#e695aa"
        ]
      ]
    },
    {
      "sku": "ASW002",
      "model": "Bondi W",
      "sub": "Sweat à capuche femme",
      "type": "hoodie",
      "fabric": "fleece",
      "gsm": 300,
      "comp": "85 % coton bio peigné, 15 % polyester recyclé",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Capuche doublée deux panneaux, cordons plats assortis",
        "Poche kangourou aux coins renforcés",
        "Bord-côtes 1x1 aux poignets et à la taille, résistants à la déformation",
        "Ruban chevron renforcé à l’intérieur du col",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "164",
          "Bleu pastel",
          "#90acc3"
        ],
        [
          "119",
          "Vert clair",
          "#c0e000"
        ],
        [
          "123",
          "Gris clair",
          "#cccccc"
        ],
        [
          "159",
          "Vert pastel",
          "#d0e6d3"
        ],
        [
          "131",
          "Beige",
          "#ddc9af"
        ],
        [
          "102",
          "Rose",
          "#e695aa"
        ]
      ],
      "photoZones": {
        "159": {
          "face": {
            "cx": 300,
            "top": 215
          },
          "pg": {
            "cx": 362,
            "top": 225
          },
          "pd": {
            "cx": 238,
            "top": 225
          },
          "col": {
            "cx": 300,
            "top": 190,
            "maxH": 110
          },
          "bas": {
            "cx": 300,
            "bottom": 555,
            "minTop": 330
          },
          "dos": {
            "cx": 300,
            "top": 200
          },
          "dd": {
            "cx": 385,
            "top": 200,
            "maxH": 280
          },
          "dg": {
            "cx": 212,
            "top": 200,
            "maxH": 280
          },
          "dbas": {
            "cx": 300,
            "bottom": 485,
            "minTop": 200
          },
          "cap": {
            "cx": 255,
            "top": 40,
            "maxH": 135
          },
          "md": {
            "a": [
              158,
              205
            ],
            "b": [
              128,
              640
            ],
            "cuffHalf": 25
          },
          "mg": {
            "a": [
              442,
              205
            ],
            "b": [
              468,
              632
            ],
            "cuffHalf": 25
          },
          "ed": {
            "a": [
              235,
              168
            ],
            "b": [
              165,
              192
            ]
          },
          "eg": {
            "a": [
              365,
              168
            ],
            "b": [
              438,
              192
            ]
          }
        }
      }
    },
    {
      "sku": "ASW007",
      "model": "Tulum",
      "sub": "Sweat à capuche unisexe",
      "type": "hoodie",
      "fabric": "fleece",
      "gsm": 340,
      "comp": "40 % coton bio, 25 % coton recyclé, 35 % polyester recyclé",
      "sizes": "XS à 3XL",
      "pt": false,
      "feat": [
        "Capuche doublée deux panneaux, cordons plats assortis réglables",
        "Poche kangourou aux coins renforcés",
        "Bord-côtes 2x2 aux poignets et à la taille",
        "Ruban renforcé à l’intérieur du col, double surpiqûre aux emmanchures",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "149",
          "Vert armée",
          "#4f8227"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "163",
          "Gris chiné",
          "#c5c5c5"
        ],
        [
          "153",
          "Gris chiné clair",
          "#e4e3df"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ]
      ],
      "placements": {"pg": {"name": "Poitrine gauche", "techs": [["Transfert numérique", "transfer", "XL", 100, 150, 0, "Digital Transfer - XL"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 145, 0, "DTG - XL"], ["Flex", "flex", "XL", 95, 60, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 95, 60, 2, "3D Transfer - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 145, 0, "DTG 3D - XL"], ["Flocage velours", "flock", "XL", 95, 60, 1, "Flock XL"], ["Holographique", "holo", "XL", 95, 60, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 95, 60, 1, "Glitter XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"]]}, "face": {"name": "Face", "techs": [["Impression textile", "print", "", 300, 260, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 300, 260, 0, "Digital Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 260, 0, "DTG - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 260, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 260, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 260, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flocage velours", "flock", "XL", 240, 260, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 260, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 260, 1, "Glitter XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"]]}, "dos": {"name": "Dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 400, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"]]}, "md": {"name": "Manche droite", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"]]}, "mg": {"name": "Manche gauche", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"]]}, "pd": {"name": "Poitrine droite", "techs": [["Transfert numérique", "transfer", "XL", 100, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 95, 60, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 95, 60, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 95, 60, 1, "Flock XL"], ["Holographique", "holo", "XL", 95, 60, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 95, 60, 1, "Glitter XL"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 145, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 145, 0, "DTG 3D - XL"]]}, "bas": {"name": "Bas devant", "techs": [["Transfert numérique", "transfer", "XL", 200, 120, 0, "Digital Transfer - XL"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Flex", "flex", "XL", 200, 120, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 200, 120, 1, "Flock XL"], ["Holographique", "holo", "XL", 200, 120, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 200, 120, 1, "Glitter XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "col": {"name": "Sous le col", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 150, 100, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 150, 100, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 150, 100, 0, "Textile Doming - XL"]]}, "dd": {"name": "Dos côté droit", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 300, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 300, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 100, 300, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 300, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 300, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 100, 300, 2, "3D Transfer - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 300, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 300, 0, "DTG 3D - XL"]]}, "dg": {"name": "Dos côté gauche", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 300, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 300, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 300, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 100, 300, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 300, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 300, 1, "Glitter XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 300, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 300, 0, "DTG 3D - XL"]]}, "dbas": {"name": "Bas du dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 90, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "ed": {"name": "Épaule droite", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "eg": {"name": "Épaule gauche", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "mbd": {"name": "Bas de manche droite", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 100, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 100, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 100, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"]]}, "mbg": {"name": "Bas de manche gauche", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 100, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 100, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 100, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"]]}, "pod": {"name": "Poignet droit", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}, "pog": {"name": "Poignet gauche", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}, "cap": {"name": "Capuche", "techs": [["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 100, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 200, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Flex", "flex", "XL", 150, 200, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 150, 200, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 200, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 200, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 150, 200, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"]]}},
      "photoZones": {
        "103": {
          "face": {
            "cx": 300,
            "top": 205
          },
          "pd": {
            "cx": 230,
            "top": 205
          },
          "pg": {
            "cx": 370,
            "top": 205
          },
          "col": {
            "cx": 300,
            "top": 160,
            "maxH": 45
          },
          "bas": {
            "cx": 300,
            "bottom": 590,
            "minTop": 430
          },
          "dos": {
            "cx": 300,
            "top": 235
          },
          "dd": {
            "cx": 385,
            "top": 240,
            "maxH": 240
          },
          "dg": {
            "cx": 215,
            "top": 240,
            "maxH": 240
          },
          "dbas": {
            "cx": 300,
            "bottom": 600,
            "minTop": 260
          },
          "cap": {
            "cx": 268,
            "top": 80,
            "maxH": 120
          },
          "md": {
            "a": [
              135,
              190
            ],
            "b": [
              108,
              612
            ],
            "cuffHalf": 25
          },
          "mg": {
            "a": [
              465,
              190
            ],
            "b": [
              505,
              612
            ],
            "cuffHalf": 25
          },
          "ed": {
            "a": [
              240,
              140
            ],
            "b": [
              140,
              185
            ]
          },
          "eg": {
            "a": [
              360,
              140
            ],
            "b": [
              460,
              185
            ]
          }
        }
      }
    },
    {
      "sku": "ASW010",
      "model": "Ericeira",
      "sub": "Sweat à capuche oversize",
      "type": "hoodie",
      "fabric": "fleece",
      "gsm": 340,
      "comp": "40 % coton bio, 25 % coton recyclé, 35 % polyester recyclé",
      "sizes": "XS à XXL",
      "pt": false,
      "feat": [
        "Capuche doublée deux panneaux",
        "Poche kangourou aux coins renforcés",
        "Ruban chevron renforcé à l’intérieur du col",
        "Coupe oversize",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "153",
          "Gris chiné clair",
          "#e4e3df"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ]
      ],
      "placements": {"pg": {"name": "Poitrine gauche", "techs": [["Transfert numérique", "transfer", "XL", 100, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 95, 60, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 95, 60, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 145, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 145, 0, "DTG 3D - XL"]]}, "face": {"name": "Face", "techs": [["Impression textile", "print", "", 300, 260, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 260, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 260, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 260, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 260, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 260, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 300, 260, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 260, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 260, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "dos": {"name": "Dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 300, 400, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "md": {"name": "Manche droite", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"]]}, "mg": {"name": "Manche gauche", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"]]}, "pd": {"name": "Poitrine droite", "techs": [["Transfert numérique", "transfer", "XL", 100, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 95, 60, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 95, 60, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 145, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 145, 0, "DTG 3D - XL"]]}, "bas": {"name": "Bas devant", "techs": [["Transfert numérique", "transfer", "XL", 200, 120, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 200, 120, 1, "Transfer Flex - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "col": {"name": "Sous le col", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 150, 100, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 150, 100, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 150, 100, 0, "Textile Doming - XL"]]}, "dd": {"name": "Dos côté droit", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 300, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 300, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 100, 300, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 300, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 300, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 100, 300, 2, "3D Transfer - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 300, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 300, 0, "DTG 3D - XL"]]}, "dg": {"name": "Dos côté gauche", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 300, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 300, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 100, 300, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 300, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 300, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 100, 300, 2, "3D Transfer - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 300, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 300, 0, "DTG 3D - XL"]]}, "dbas": {"name": "Bas du dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 90, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "ed": {"name": "Épaule droite", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "eg": {"name": "Épaule gauche", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "mbd": {"name": "Bas de manche droite", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"]]}, "mbg": {"name": "Bas de manche gauche", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"]]}, "pod": {"name": "Poignet droit", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}, "pog": {"name": "Poignet gauche", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}, "cap": {"name": "Capuche", "techs": [["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 100, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 200, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Flex", "flex", "XL", 150, 200, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 150, 200, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 200, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 200, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 150, 200, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"]]}},
      "photoZones": {"103": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}, "134": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}, "143": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}, "115": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}, "111": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}, "153": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}, "116": {"face": {"cx": 300, "top": 192}, "pg": {"cx": 368, "top": 196}, "pd": {"cx": 232, "top": 196}, "col": {"cx": 300, "top": 174, "maxH": 80}, "bas": {"cx": 300, "bottom": 512, "minTop": 330}, "dos": {"cx": 300, "top": 232}, "dd": {"cx": 392, "top": 232, "maxH": 280}, "dg": {"cx": 208, "top": 232, "maxH": 280}, "dbas": {"cx": 300, "bottom": 535, "minTop": 232}, "cap": {"cx": 262, "top": 92, "maxH": 110}, "md": {"a": [143, 262], "b": [112, 596], "cuffHalf": 20}, "mg": {"a": [457, 262], "b": [488, 596], "cuffHalf": 20}, "ed": {"a": [236, 168], "b": [142, 228]}, "eg": {"a": [364, 168], "b": [458, 228]}}}
    },
    {
      "sku": "ASW003",
      "model": "Waikiki U",
      "sub": "Sweat col rond unisexe",
      "type": "crew",
      "fabric": "fleece",
      "gsm": 300,
      "comp": "85 % coton bio peigné, 15 % polyester recyclé",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Col, taille et poignets bord-côtes 1x1 indéformables",
        "Ruban chevron renforcé à l’intérieur du col",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "164",
          "Bleu pastel",
          "#90acc3"
        ],
        [
          "119",
          "Vert clair",
          "#c6efde"
        ],
        [
          "123",
          "Gris clair",
          "#cccccc"
        ],
        [
          "159",
          "Vert pastel",
          "#d0e6d3"
        ],
        [
          "131",
          "Beige",
          "#ddc9af"
        ],
        [
          "102",
          "Rose",
          "#e695aa"
        ]
      ]
    },
    {
      "sku": "ASW004",
      "model": "Waikiki W",
      "sub": "Sweat col rond femme",
      "type": "crew",
      "fabric": "fleece",
      "gsm": 300,
      "comp": "85 % coton bio peigné, 15 % polyester recyclé",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Col, taille et poignets bord-côtes 1x1 indéformables",
        "Ruban chevron renforcé à l’intérieur du col",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "164",
          "Bleu pastel",
          "#90acc3"
        ],
        [
          "119",
          "Vert clair",
          "#c6efde"
        ],
        [
          "123",
          "Gris clair",
          "#cccccc"
        ],
        [
          "159",
          "Vert pastel",
          "#d0e6d3"
        ],
        [
          "131",
          "Beige",
          "#ddc9af"
        ],
        [
          "102",
          "Rose",
          "#e695aa"
        ]
      ]
    },
    {
      "sku": "ASW006",
      "model": "Nazaré",
      "sub": "Sweat col rond unisexe",
      "type": "crew",
      "fabric": "fleece",
      "gsm": 340,
      "comp": "40 % coton bio, 25 % coton recyclé, 35 % polyester recyclé",
      "sizes": "XS à 3XL",
      "pt": false,
      "feat": [
        "Col, taille et poignets bord-côtes 2x2 indéformables",
        "Ruban chevron renforcé à l’intérieur du col",
        "Double surpiqûre aux emmanchures",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "149",
          "Vert armée",
          "#4f8227"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "163",
          "Gris chiné",
          "#c5c5c5"
        ],
        [
          "153",
          "Gris chiné clair",
          "#e4e3df"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ]
      ],
      "photoZones": {"134": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "103": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "143": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "149": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "115": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "111": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "163": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "153": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}, "116": {"face": {"cx": 300, "top": 160}, "pd": {"cx": 225, "top": 165}, "pg": {"cx": 375, "top": 165}, "col": {"cx": 300, "top": 133, "maxH": 40}, "bas": {"cx": 300, "bottom": 590, "minTop": 380}, "nuq": {"cx": 300, "top": 90, "maxH": 50}, "dos": {"cx": 300, "top": 130}, "dd": {"cx": 385, "top": 135, "maxH": 300}, "dg": {"cx": 215, "top": 135, "maxH": 300}, "dbas": {"cx": 300, "bottom": 600, "minTop": 200}, "md": {"a": [125, 165], "b": [100, 590], "cuffHalf": 26}, "mg": {"a": [475, 165], "b": [497, 590], "cuffHalf": 26}, "ed": {"a": [250, 95], "b": [140, 145]}, "eg": {"a": [350, 95], "b": [460, 145]}}},
      "placements": {"pg": {"name": "Poitrine gauche", "techs": [["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Flex", "flex", "Std", 95, 60, 1, "Transfer Flex - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Transfert 3D", "t3d", "Std", 95, 60, 2, "3D Transfer - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Flocage velours", "flock", "Std", 95, 60, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 95, 60, 1, "Glitter Std"], ["Holographique", "holo", "Std", 95, 60, 1, "Aurora/Holographic - Std"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"]]}, "face": {"name": "Face", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 300, 400, 2, "3D Transfer - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"]]}, "dos": {"name": "Dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 400, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"]]}, "md": {"name": "Manche droite", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 150, 0, "DTG- Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"]]}, "mg": {"name": "Manche gauche", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 150, 0, "DTG- Std"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"]]}, "pd": {"name": "Poitrine droite", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Flex", "flex", "Std", 95, 60, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 95, 60, 2, "3D Transfer - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flocage velours", "flock", "Std", 95, 60, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 95, 60, 1, "Glitter Std"], ["Holographique", "holo", "Std", 95, 60, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG - XL"]]}, "bas": {"name": "Bas devant", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Doming textile", "doming", "Std", 140, 90, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "col": {"name": "Sous le col", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 150, 100, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "dd": {"name": "Dos côté droit", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"]]}, "dg": {"name": "Dos côté gauche", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"]]}, "dbas": {"name": "Bas du dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Doming textile", "doming", "Std", 140, 90, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "nuq": {"name": "Nuque", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 100, 150, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Doming textile", "doming", "Std", 100, 150, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 100, 150, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "ed": {"name": "Épaule droite", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "eg": {"name": "Épaule gauche", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG- Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "mbd": {"name": "Bas de manche droite", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 100, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 100, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 100, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"]]}, "mbg": {"name": "Bas de manche gauche", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 60, 100, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 100, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 100, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"]]}, "pod": {"name": "Poignet droit", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}, "pog": {"name": "Poignet gauche", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}}
    },
    {
      "sku": "ASW008",
      "model": "Capri",
      "sub": "Sweat col rond unisexe, intérieur bouclette",
      "type": "capri",
      "fabric": "terry",
      "gsm": 300,
      "comp": "100 % coton bio",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Molleton bouclette à l’intérieur, doux et respirant",
        "Col, taille et poignets bord-côtes 1x1 indéformables",
        "Ruban chevron renforcé à l’intérieur du col",
        "Triangle décoratif sous le col",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "174",
          "Bleu pétrole",
          "#009071"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "113",
          "Gris",
          "#999999"
        ],
        [
          "125",
          "Terracotta",
          "#b24b4f"
        ],
        [
          "141",
          "Taupe",
          "#beafaa"
        ],
        [
          "142",
          "Lilas",
          "#c0a4b3"
        ],
        [
          "128",
          "Orange",
          "#ef941b"
        ],
        [
          "108",
          "Jaune",
          "#f4e745"
        ]
      ]
    },
    {
      "sku": "ASW009",
      "model": "Whitehaven",
      "sub": "Sweat col rond oversize",
      "type": "crew",
      "fabric": "fleece",
      "gsm": 340,
      "comp": "40 % coton bio, 25 % coton recyclé, 35 % polyester recyclé",
      "sizes": "XS à XXL",
      "pt": false,
      "feat": [
        "Coupe oversize",
        "Ruban renforcé à l’intérieur du col",
        "Simple surpiqûre aux emmanchures",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "153",
          "Gris chiné clair",
          "#e4e3df"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ]
      ]
    },
    {
      "sku": "ASW005",
      "model": "Malibu",
      "sub": "Sweat col zippé 1/4",
      "type": "zip",
      "fabric": "fleece",
      "gsm": 340,
      "comp": "40 % coton bio, 25 % coton recyclé, 35 % polyester recyclé",
      "sizes": "XS à 3XL",
      "pt": false,
      "feat": [
        "Col montant zippé",
        "Bord-côtes 1x1 indéformables à la taille et aux poignets",
        "Double surpiqûre aux emmanchures, poignets et bas",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "149",
          "Vert armée",
          "#4f8227"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "163",
          "Gris chiné",
          "#c5c5c5"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ]
      ],
      "placements": {"pg": {"name": "Poitrine gauche", "techs": [["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 95, 60, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 95, 60, 2, "3D Transfer - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"], ["Flocage velours", "flock", "Std", 95, 60, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 95, 60, 1, "Glitter Std"], ["Holographique", "holo", "Std", 95, 60, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG - Std"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG XL"]]}, "face": {"name": "Face", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Transfert 3D", "t3d", "XL", 300, 400, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "dos": {"name": "Dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 140, 95, 2, "3D Transfer - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Doming textile", "doming", "Std", 140, 95, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 400, 2, "3D Transfer - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"]]}, "md": {"name": "Manche droite", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"]]}, "mg": {"name": "Manche gauche", "techs": [["Transfert numérique", "transfer", "Std", 60, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 60, 450, 0, "Digital Transfer - XL"], ["Transfert 3D", "t3d", "XL", 60, 450, 2, "3D Transfer - XL"], ["Flex", "flex", "Std", 60, 150, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 60, 150, 2, "3D Transfer - Std"], ["Flocage velours", "flock", "Std", 60, 150, 1, "Flock Std"], ["Impression directe 3D", "dtg3d", "Std", 60, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 60, 450, 1, "Transfer Flex - XL"], ["Pailleté", "glitter", "Std", 60, 150, 1, "Glitter Std"], ["Holographique", "holo", "Std", 60, 150, 1, "Aurora/Holographic - Std"], ["Impression directe 3D", "dtg3d", "XL", 60, 450, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 450, 0, "DTG XL"], ["Impression directe (DTG)", "dtg", "Std", 60, 145, 0, "DTG - Std"], ["Flocage velours", "flock", "XL", 60, 450, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 450, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 450, 1, "Glitter XL"]]}, "pd": {"name": "Poitrine droite", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "XL", 100, 60, 4, "Embroidery - XL"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 95, 60, 1, "Transfer Flex - Std"], ["Transfert 3D", "t3d", "Std", 95, 60, 2, "3D Transfer - Std"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"], ["Flocage velours", "flock", "Std", 95, 60, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 95, 60, 1, "Glitter Std"], ["Holographique", "holo", "Std", 95, 60, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 100, 60, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Broderie point spécial", "emb", "XL", 100, 60, 4, "Embroidery - Special Stitch - XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG XL"]]}, "bas": {"name": "Bas devant", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Doming textile", "doming", "Std", 140, 90, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "col": {"name": "Sous le col", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 150, 100, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "dd": {"name": "Dos côté droit", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG XL"]]}, "dg": {"name": "Dos côté gauche", "techs": [["Impression textile", "print", "", 100, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 100, 150, 0, "Digital Transfer - Std"], ["Transfert numérique", "transfer", "XL", 100, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 95, 140, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Impression directe (DTG)", "dtg", "Std", 100, 145, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 100, 145, 0, "DTG 3D - Std"], ["Flex", "flex", "XL", 100, 400, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 100, 400, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 100, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 100, 400, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 100, 400, 1, "Glitter XL"], ["Écusson brodé", "patch", "XL", 120, 100, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 100, 400, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 100, 400, 0, "DTG XL"]]}, "dbas": {"name": "Bas du dos", "techs": [["Impression textile", "print", "", 300, 300, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 210, 150, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 200, 120, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 400, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Broderie 3D", "emb3d", "Std", 120, 100, 2, "Embroidery 3D -Std"], ["Broderie point relief", "emb3d", "Std", 100, 100, 4, "Embroidery - Raised Stitch - Std"], ["Broderie point spécial", "emb", "Std", 100, 100, 4, "Embroidery - Special Stitch - Std"], ["Broderie fil coupé", "emb", "Std", 100, 100, 4, "Embroidery - Cut Thread - Std"], ["Broderie sequins", "sequins", "Std", 100, 100, 1, "Embroidery - Sequins - Std"], ["Broderie contour", "outline", "Std", 120, 100, 1, "Embroidery - Outline - Std"], ["Écusson brodé", "patch", "Std", 120, 100, 4, "Patch Embroidery - Std"], ["Broderie découpe laser", "emb", "Std", 100, 100, 4, "Embroidery - Laser Cut - Std"], ["Broderie quadri", "embq", "Std", 200, 120, 0, "Full Colour Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Strass", "strass", "Std", 150, 100, 2, "Strass - Std"], ["Embossage", "emboss", "Std", 150, 100, 0, "Embossing - Std"], ["Doming textile", "doming", "Std", 140, 90, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 150, 100, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 240, 400, 1, "Transfer Flex - XL"], ["Flocage velours", "flock", "XL", 240, 400, 1, "Flock XL"], ["Holographique", "holo", "XL", 240, 400, 1, "Aurora/Holographic - XL"], ["Broderie quadri", "embq", "XL", 250, 250, 0, "Full Colour Embroidery - XL"], ["Pailleté", "glitter", "XL", 240, 400, 1, "Glitter XL"], ["Broderie contour", "outline", "XL", 160, 150, 1, "Embroidery - Outline - XL"], ["Broderie découpe laser", "emb", "XL", 250, 250, 4, "Embroidery - Laser Cut - XL"], ["Broderie", "emb", "XL", 250, 250, 4, "Embroidery - XL"], ["Broderie 3D", "emb3d", "XL", 160, 150, 2, "3D Embroidery - XL"], ["Broderie point relief", "emb3d", "XL", 250, 250, 4, "Embroidery - Raised Stitch - XL"], ["Broderie point spécial", "emb", "XL", 250, 250, 4, "Embroidery - Special Stitch - XL"], ["Broderie fil coupé", "emb", "XL", 250, 250, 4, "Embroidery - Cut Thread - XL"], ["Broderie sequins", "sequins", "XL", 250, 250, 1, "Embroidery - Sequins - XL"], ["Écusson brodé", "patch", "XL", 250, 250, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 300, 420, 0, "DTG 3D - XL"], ["Embossage avec transfert", "embossT", "XL", 200, 150, 0, "Embossing with Transfer - XL"], ["Embossage", "emboss", "XL", 200, 150, 0, "Embossing - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Impression directe (DTG)", "dtg", "XL", 300, 420, 0, "DTG XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"], ["Strass", "strass", "XL", 200, 300, 2, "Strass - XL"], ["Embossage avec transfert", "embossT", "Std", 150, 100, 0, "Embossing with Transfer - Std"]]}, "nuq": {"name": "Nuque", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 100, 150, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Doming textile", "doming", "Std", 100, 150, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 100, 150, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "ed": {"name": "Épaule droite", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "eg": {"name": "Épaule gauche", "techs": [["Impression textile", "print", "", 150, 150, 3, "Textile Print"], ["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 60, 60, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 150, 150, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 150, 100, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 150, 100, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 150, 100, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 150, 100, 1, "Aurora/Holographic - Std"], ["Écusson brodé", "patch", "Std", 60, 60, 4, "Patch Embroidery - Std"], ["Impression directe (DTG)", "dtg", "Std", 145, 100, 0, "DTG - Std"], ["Impression directe 3D", "dtg3d", "Std", 145, 100, 0, "DTG 3D - Std"], ["Doming textile", "doming", "Std", 150, 100, 0, "Textile Doming - Std"], ["Flex", "flex", "XL", 150, 150, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 150, 150, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 150, 150, 1, "Flock XL"], ["Holographique", "holo", "XL", 150, 150, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 150, 150, 1, "Glitter XL"], ["Broderie", "emb", "XL", 150, 150, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 150, 150, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 150, 150, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 150, 150, 0, "DTG XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]}, "mbd": {"name": "Bas de manche droite", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 60, 100, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 100, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 100, 1, "Glitter XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"]]}, "mbg": {"name": "Bas de manche gauche", "techs": [["Transfert numérique", "transfer", "XL", 60, 100, 0, "Digital Transfer - XL"], ["Flex", "flex", "XL", 60, 100, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 60, 100, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 60, 100, 1, "Flock XL"], ["Holographique", "holo", "XL", 60, 100, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 60, 100, 1, "Glitter XL"], ["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"], ["Écusson brodé", "patch", "XL", 60, 60, 4, "Patch Embroidery  - XL"], ["Impression directe 3D", "dtg3d", "XL", 60, 100, 0, "DTG 3D - XL"], ["Impression directe (DTG)", "dtg", "XL", 60, 100, 0, "DTG XL"]]}, "pod": {"name": "Poignet droit", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}, "pog": {"name": "Poignet gauche", "techs": [["Broderie", "emb", "XL", 35, 55, 4, "Embroidery - XL"]]}},
      "photoZones": {"103": {"face": {"cx": 300, "top": 258}, "pd": {"cx": 225, "top": 200}, "pg": {"cx": 375, "top": 200}, "col": {"cx": 300, "top": 80, "maxH": 50}, "bas": {"cx": 300, "bottom": 585, "minTop": 400}, "dos": {"cx": 300, "top": 160}, "dd": {"cx": 385, "top": 165, "maxH": 260}, "dg": {"cx": 215, "top": 165, "maxH": 260}, "dbas": {"cx": 300, "bottom": 590, "minTop": 200}, "md": {"a": [150, 168], "b": [112, 615], "cuffHalf": 25}, "mg": {"a": [450, 168], "b": [500, 622], "cuffHalf": 25}, "ed": {"a": [245, 140], "b": [150, 170]}, "eg": {"a": [355, 140], "b": [450, 170]}, "nuq": {"cx": 300, "top": 114, "maxH": 60}}, "134": {"face": {"cx": 300, "top": 258}, "pd": {"cx": 225, "top": 200}, "pg": {"cx": 375, "top": 200}, "col": {"cx": 300, "top": 80, "maxH": 50}, "bas": {"cx": 300, "bottom": 585, "minTop": 400}, "dos": {"cx": 300, "top": 160}, "dd": {"cx": 385, "top": 165, "maxH": 260}, "dg": {"cx": 215, "top": 165, "maxH": 260}, "dbas": {"cx": 300, "bottom": 590, "minTop": 200}, "md": {"a": [150, 168], "b": [112, 615], "cuffHalf": 25}, "mg": {"a": [450, 168], "b": [500, 622], "cuffHalf": 25}, "ed": {"a": [245, 140], "b": [150, 170]}, "eg": {"a": [355, 140], "b": [450, 170]}, "nuq": {"cx": 300, "top": 114, "maxH": 60}}, "149": {"face": {"cx": 300, "top": 258}, "pd": {"cx": 225, "top": 200}, "pg": {"cx": 375, "top": 200}, "col": {"cx": 300, "top": 80, "maxH": 50}, "bas": {"cx": 300, "bottom": 585, "minTop": 400}, "dos": {"cx": 300, "top": 160}, "dd": {"cx": 385, "top": 165, "maxH": 260}, "dg": {"cx": 215, "top": 165, "maxH": 260}, "dbas": {"cx": 300, "bottom": 590, "minTop": 200}, "md": {"a": [150, 168], "b": [112, 615], "cuffHalf": 25}, "mg": {"a": [450, 168], "b": [500, 622], "cuffHalf": 25}, "ed": {"a": [245, 140], "b": [150, 170]}, "eg": {"a": [355, 140], "b": [450, 170]}, "nuq": {"cx": 300, "top": 114, "maxH": 60}}, "115": {"face": {"cx": 300, "top": 258}, "pd": {"cx": 225, "top": 200}, "pg": {"cx": 375, "top": 200}, "col": {"cx": 300, "top": 80, "maxH": 50}, "bas": {"cx": 300, "bottom": 585, "minTop": 400}, "dos": {"cx": 300, "top": 160}, "dd": {"cx": 385, "top": 165, "maxH": 260}, "dg": {"cx": 215, "top": 165, "maxH": 260}, "dbas": {"cx": 300, "bottom": 590, "minTop": 200}, "md": {"a": [150, 168], "b": [112, 615], "cuffHalf": 25}, "mg": {"a": [450, 168], "b": [500, 622], "cuffHalf": 25}, "ed": {"a": [245, 140], "b": [150, 170]}, "eg": {"a": [355, 140], "b": [450, 170]}, "nuq": {"cx": 300, "top": 114, "maxH": 60}}, "163": {"face": {"cx": 300, "top": 258}, "pd": {"cx": 225, "top": 200}, "pg": {"cx": 375, "top": 200}, "col": {"cx": 300, "top": 80, "maxH": 50}, "bas": {"cx": 300, "bottom": 585, "minTop": 400}, "dos": {"cx": 300, "top": 160}, "dd": {"cx": 385, "top": 165, "maxH": 260}, "dg": {"cx": 215, "top": 165, "maxH": 260}, "dbas": {"cx": 300, "bottom": 590, "minTop": 200}, "md": {"a": [150, 168], "b": [112, 615], "cuffHalf": 25}, "mg": {"a": [450, 168], "b": [500, 622], "cuffHalf": 25}, "ed": {"a": [245, 140], "b": [150, 170]}, "eg": {"a": [355, 140], "b": [450, 170]}, "nuq": {"cx": 300, "top": 114, "maxH": 60}}, "116": {"face": {"cx": 300, "top": 258}, "pd": {"cx": 225, "top": 200}, "pg": {"cx": 375, "top": 200}, "col": {"cx": 300, "top": 80, "maxH": 50}, "bas": {"cx": 300, "bottom": 585, "minTop": 400}, "dos": {"cx": 300, "top": 160}, "dd": {"cx": 385, "top": 165, "maxH": 260}, "dg": {"cx": 215, "top": 165, "maxH": 260}, "dbas": {"cx": 300, "bottom": 590, "minTop": 200}, "md": {"a": [150, 168], "b": [112, 615], "cuffHalf": 25}, "mg": {"a": [450, 168], "b": [500, 622], "cuffHalf": 25}, "ed": {"a": [245, 140], "b": [150, 170]}, "eg": {"a": [355, 140], "b": [450, 170]}, "nuq": {"cx": 300, "top": 114, "maxH": 60}}}
    },
    {
      "sku": "ATS006",
      "model": "Tamariz",
      "sub": "T-shirt léger unisexe",
      "type": "tee",
      "fabric": "jersey",
      "gsm": 140,
      "comp": "100 % coton bio",
      "sizes": "XS à 3XL",
      "pt": false,
      "feat": [
        "Col rond bord-côte 1x1 contre la déformation",
        "Double surpiqûre aux épaules et emmanchures",
        "Coutures latérales, coupe regular, toucher doux",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "149",
          "Vert armée",
          "#4f8227"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "163",
          "Gris chiné",
          "#c5c5c5"
        ],
        [
          "112",
          "Rose clair",
          "#ecc7cd"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ],
        [
          "106",
          "Blanc",
          "#ffffff"
        ]
      ]
    },
    {
      "sku": "ATS001",
      "model": "Copacabana U",
      "sub": "T-shirt unisexe",
      "type": "tee",
      "fabric": "jersey",
      "gsm": 165,
      "comp": "100 % coton bio peigné",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Col rond bord-côte 1x1 et ruban d’épaule à épaule renforcé",
        "Coutures latérales, coupe regular, toucher doux",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "164",
          "Bleu pastel",
          "#90acc3"
        ],
        [
          "119",
          "Vert clair",
          "#c0e000"
        ],
        [
          "123",
          "Gris clair",
          "#cccccc"
        ],
        [
          "159",
          "Vert pastel",
          "#d0e6d3"
        ],
        [
          "131",
          "Beige",
          "#ddc9af"
        ],
        [
          "102",
          "Rose",
          "#e695aa"
        ],
        [
          "106",
          "Blanc",
          "#ffffff"
        ]
      ]
    },
    {
      "sku": "ATS002",
      "model": "Copacabana W",
      "sub": "T-shirt femme",
      "type": "tee",
      "fabric": "jersey",
      "gsm": 165,
      "comp": "100 % coton bio peigné",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Col rond bord-côte 1x1 et ruban d’épaule à épaule renforcé",
        "Coutures latérales, coupe regular, toucher doux",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "164",
          "Bleu pastel",
          "#90acc3"
        ],
        [
          "119",
          "Vert clair",
          "#c0e000"
        ],
        [
          "123",
          "Gris clair",
          "#cccccc"
        ],
        [
          "159",
          "Vert pastel",
          "#d0e6d3"
        ],
        [
          "131",
          "Beige",
          "#ddc9af"
        ],
        [
          "102",
          "Rose",
          "#e695aa"
        ],
        [
          "106",
          "Blanc",
          "#ffffff"
        ]
      ]
    },
    {
      "sku": "ATS003",
      "model": "Maya",
      "sub": "T-shirt unisexe",
      "type": "tee",
      "fabric": "jersey",
      "gsm": 180,
      "comp": "100 % coton bio",
      "sizes": "XS à 3XL",
      "pt": false,
      "feat": [
        "Col rond bord-côte 1x1 contre la déformation",
        "Double surpiqûre aux épaules et emmanchures",
        "Coutures latérales, coupe regular, toucher doux",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "149",
          "Vert armée",
          "#4f8227"
        ],
        [
          "115",
          "Bordeaux",
          "#801710"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "163",
          "Gris chiné",
          "#c5c5c5"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ],
        [
          "106",
          "Blanc",
          "#ffffff"
        ]
      ]
    },
    {
      "sku": "ATS004",
      "model": "Paloma",
      "sub": "T-shirt oversize, double jersey gratté",
      "type": "tee",
      "fabric": "double",
      "gsm": 240,
      "comp": "100 % coton bio",
      "sizes": "XS à XXL",
      "pt": false,
      "feat": [
        "Double jersey molletonné gratté",
        "Col rond bord-côte 1x1, double surpiqûre aux épaules, col et emmanchures",
        "Coutures latérales, toucher doux",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "143",
          "Anthracite",
          "#4e515a"
        ],
        [
          "111",
          "Marron clair",
          "#ac8c5f"
        ],
        [
          "163",
          "Gris chiné",
          "#c5c5c5"
        ],
        [
          "116",
          "Blanc cassé",
          "#f6f4e5"
        ],
        [
          "106",
          "Blanc",
          "#ffffff"
        ]
      ]
    },
    {
      "sku": "ATS005",
      "model": "Ipanema",
      "sub": "Polo manches courtes unisexe",
      "type": "polo",
      "fabric": "jersey",
      "gsm": 160,
      "comp": "100 % coton bio",
      "sizes": "S à 3XL",
      "pt": false,
      "feat": [
        "Patte de boutonnage 2 boutons et ruban de col renforcé",
        "Col et poignets dans le même tissu",
        "Coutures latérales avec fentes, toucher doux",
        "Sans étiquette de marque à l’encolure"
      ],
      "colors": [
        [
          "103",
          "Noir",
          "#000000"
        ],
        [
          "174",
          "Bleu pétrole",
          "#009071"
        ],
        [
          "129",
          "Vert foncé",
          "#068740"
        ],
        [
          "134",
          "Bleu marine",
          "#344f6a"
        ],
        [
          "113",
          "Gris",
          "#999999"
        ],
        [
          "125",
          "Terracotta",
          "#b24b4f"
        ],
        [
          "141",
          "Taupe",
          "#beafaa"
        ],
        [
          "142",
          "Lilas",
          "#c0a4b3"
        ],
        [
          "128",
          "Orange",
          "#ef941b"
        ],
        [
          "108",
          "Jaune",
          "#f4e745"
        ],
        [
          "106",
          "Blanc",
          "#ffffff"
        ]
      ]
    }
  ],
  "placements": {
    "pg": {
      "name": "Poitrine gauche",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "XL",
          100,
          150,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "XL",
          95,
          60,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          95,
          60,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie quadri",
          "embq",
          "XL",
          100,
          60,
          0,
          "Full Colour Embroidery - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          100,
          60,
          4,
          "Embroidery - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          120,
          100,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Broderie point spécial",
          "emb",
          "XL",
          100,
          60,
          4,
          "Embroidery - Special Stitch - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          100,
          145,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          100,
          145,
          0,
          "DTG 3D - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          95,
          60,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "face": {
      "name": "Face",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          300,
          260,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          210,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          200,
          120,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          300,
          260,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          140,
          95,
          2,
          "3D Transfer - Std"
        ],
        [
          "Broderie 3D",
          "emb3d",
          "Std",
          120,
          100,
          2,
          "Embroidery 3D -Std"
        ],
        [
          "Broderie point relief",
          "emb3d",
          "Std",
          100,
          100,
          4,
          "Embroidery - Raised Stitch - Std"
        ],
        [
          "Broderie point spécial",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Special Stitch - Std"
        ],
        [
          "Broderie fil coupé",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Cut Thread - Std"
        ],
        [
          "Broderie sequins",
          "sequins",
          "Std",
          100,
          100,
          1,
          "Embroidery - Sequins - Std"
        ],
        [
          "Écusson brodé",
          "patch",
          "Std",
          120,
          100,
          4,
          "Patch Embroidery - Std"
        ],
        [
          "Broderie quadri",
          "embq",
          "Std",
          200,
          120,
          0,
          "Full Colour Embroidery - Std"
        ],
        [
          "Broderie contour",
          "outline",
          "Std",
          120,
          100,
          1,
          "Embroidery - Outline - Std"
        ],
        [
          "Broderie découpe laser",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Laser Cut - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          145,
          100,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          145,
          100,
          0,
          "DTG 3D - Std"
        ],
        [
          "Embossage",
          "emboss",
          "Std",
          150,
          100,
          0,
          "Embossing - Std"
        ],
        [
          "Strass",
          "strass",
          "Std",
          150,
          100,
          2,
          "Strass - Std"
        ],
        [
          "Doming textile",
          "doming",
          "Std",
          140,
          95,
          0,
          "Textile Doming - Std"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "Std",
          150,
          100,
          0,
          "High Frequency Print - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          240,
          260,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          240,
          260,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie quadri",
          "embq",
          "XL",
          250,
          250,
          0,
          "Full Colour Embroidery - XL"
        ],
        [
          "Broderie contour",
          "outline",
          "XL",
          160,
          150,
          1,
          "Embroidery - Outline - XL"
        ],
        [
          "Broderie découpe laser",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Laser Cut - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - XL"
        ],
        [
          "Broderie 3D",
          "emb3d",
          "XL",
          160,
          150,
          2,
          "3D Embroidery - XL"
        ],
        [
          "Broderie point relief",
          "emb3d",
          "XL",
          250,
          250,
          4,
          "Embroidery - Raised Stitch - XL"
        ],
        [
          "Broderie point spécial",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Special Stitch - XL"
        ],
        [
          "Broderie fil coupé",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Cut Thread - XL"
        ],
        [
          "Broderie sequins",
          "sequins",
          "XL",
          250,
          250,
          1,
          "Embroidery - Sequins - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          250,
          250,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          300,
          260,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          300,
          260,
          0,
          "DTG 3D - XL"
        ],
        [
          "Embossage avec transfert",
          "embossT",
          "XL",
          200,
          150,
          0,
          "Embossing with Transfer - XL"
        ],
        [
          "Embossage",
          "emboss",
          "XL",
          200,
          150,
          0,
          "Embossing - XL"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "XL",
          200,
          150,
          0,
          "High Frequency Print - XL"
        ],
        [
          "Strass",
          "strass",
          "XL",
          200,
          300,
          2,
          "Strass - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          200,
          150,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          240,
          260,
          1,
          "Transfer Flex Special - XL"
        ],
        [
          "Embossage avec transfert",
          "embossT",
          "Std",
          150,
          100,
          0,
          "Embossing with Transfer - Std"
        ],
        [
          "Flocage velours",
          "flock",
          "XL",
          240,
          260,
          1,
          "Flock XL"
        ],
        [
          "Holographique",
          "holo",
          "XL",
          240,
          260,
          1,
          "Aurora/Holographic - XL"
        ],
        [
          "Pailleté",
          "glitter",
          "XL",
          240,
          260,
          1,
          "Glitter XL"
        ]
      ]
    },
    "dos": {
      "name": "Dos",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          300,
          300,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          210,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          200,
          120,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          300,
          400,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          140,
          95,
          2,
          "3D Transfer - Std"
        ],
        [
          "Broderie 3D",
          "emb3d",
          "Std",
          120,
          100,
          2,
          "Embroidery 3D -Std"
        ],
        [
          "Broderie point relief",
          "emb3d",
          "Std",
          100,
          100,
          4,
          "Embroidery - Raised Stitch - Std"
        ],
        [
          "Broderie point spécial",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Special Stitch - Std"
        ],
        [
          "Broderie fil coupé",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Cut Thread - Std"
        ],
        [
          "Broderie sequins",
          "sequins",
          "Std",
          100,
          100,
          1,
          "Embroidery - Sequins - Std"
        ],
        [
          "Écusson brodé",
          "patch",
          "Std",
          120,
          100,
          4,
          "Patch Embroidery - Std"
        ],
        [
          "Broderie quadri",
          "embq",
          "Std",
          200,
          120,
          0,
          "Full Colour Embroidery - Std"
        ],
        [
          "Broderie contour",
          "outline",
          "Std",
          120,
          100,
          1,
          "Embroidery - Outline - Std"
        ],
        [
          "Broderie découpe laser",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Laser Cut - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          145,
          100,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          145,
          100,
          0,
          "DTG 3D - Std"
        ],
        [
          "Embossage",
          "emboss",
          "Std",
          150,
          100,
          0,
          "Embossing - Std"
        ],
        [
          "Strass",
          "strass",
          "Std",
          150,
          100,
          2,
          "Strass - Std"
        ],
        [
          "Doming textile",
          "doming",
          "Std",
          140,
          95,
          0,
          "Textile Doming - Std"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "Std",
          150,
          100,
          0,
          "High Frequency Print - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          240,
          400,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          300,
          400,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie quadri",
          "embq",
          "XL",
          250,
          250,
          0,
          "Full Colour Embroidery - XL"
        ],
        [
          "Broderie contour",
          "outline",
          "XL",
          160,
          150,
          1,
          "Embroidery - Outline - XL"
        ],
        [
          "Broderie découpe laser",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Laser Cut - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - XL"
        ],
        [
          "Broderie 3D",
          "emb3d",
          "XL",
          160,
          150,
          2,
          "3D Embroidery - XL"
        ],
        [
          "Broderie point relief",
          "emb3d",
          "XL",
          250,
          250,
          4,
          "Embroidery - Raised Stitch - XL"
        ],
        [
          "Broderie point spécial",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Special Stitch - XL"
        ],
        [
          "Broderie fil coupé",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Cut Thread - XL"
        ],
        [
          "Broderie sequins",
          "sequins",
          "XL",
          250,
          250,
          1,
          "Embroidery - Sequins - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          250,
          250,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          300,
          420,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          300,
          420,
          0,
          "DTG 3D - XL"
        ],
        [
          "Embossage avec transfert",
          "embossT",
          "XL",
          200,
          150,
          0,
          "Embossing with Transfer - XL"
        ],
        [
          "Embossage",
          "emboss",
          "XL",
          200,
          150,
          0,
          "Embossing - XL"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "XL",
          200,
          150,
          0,
          "High Frequency Print - XL"
        ],
        [
          "Strass",
          "strass",
          "XL",
          200,
          300,
          2,
          "Strass - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          200,
          150,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          240,
          400,
          1,
          "Transfer Flex Special - XL"
        ],
        [
          "Embossage avec transfert",
          "embossT",
          "Std",
          150,
          100,
          0,
          "Embossing with Transfer - Std"
        ],
        [
          "Flocage velours",
          "flock",
          "XL",
          240,
          400,
          1,
          "Flock XL"
        ],
        [
          "Holographique",
          "holo",
          "XL",
          240,
          400,
          1,
          "Aurora/Holographic - XL"
        ],
        [
          "Pailleté",
          "glitter",
          "XL",
          240,
          400,
          1,
          "Glitter XL"
        ]
      ]
    },
    "md": {
      "name": "Manche droite",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "Std",
          60,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          60,
          450,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          60,
          150,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          60,
          150,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          60,
          150,
          2,
          "3D Transfer - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          60,
          150,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "",
          60,
          145,
          0,
          "DTG"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          60,
          145,
          0,
          "DTG 3D - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          60,
          450,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          60,
          450,
          2,
          "3D Transfer - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          60,
          450,
          0,
          "DTG 3D - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          60,
          450,
          0,
          "DTG XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          60,
          450,
          1,
          "Transfer Flex Special - XL"
        ],
        [
          "Flocage velours",
          "flock",
          "XL",
          60,
          450,
          1,
          "Flock XL"
        ],
        [
          "Holographique",
          "holo",
          "XL",
          60,
          450,
          1,
          "Aurora/Holographic - XL"
        ],
        [
          "Pailleté",
          "glitter",
          "XL",
          60,
          450,
          1,
          "Glitter XL"
        ]
      ]
    },
    "mg": {
      "name": "Manche gauche",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "Std",
          60,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          60,
          450,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          60,
          150,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          60,
          150,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          60,
          150,
          2,
          "3D Transfer - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          60,
          150,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "",
          60,
          145,
          0,
          "DTG"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          60,
          145,
          0,
          "DTG 3D - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          60,
          450,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          60,
          450,
          2,
          "3D Transfer - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          60,
          450,
          0,
          "DTG 3D - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          60,
          450,
          0,
          "DTG XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          60,
          450,
          1,
          "Transfer Flex Special - XL"
        ],
        [
          "Flocage velours",
          "flock",
          "XL",
          60,
          450,
          1,
          "Flock XL"
        ],
        [
          "Holographique",
          "holo",
          "XL",
          60,
          450,
          1,
          "Aurora/Holographic - XL"
        ],
        [
          "Pailleté",
          "glitter",
          "XL",
          60,
          450,
          1,
          "Glitter XL"
        ]
      ]
    },
    "pd": {
      "name": "Poitrine droite",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "XL",
          100,
          150,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          95,
          60,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          95,
          60,
          2,
          "3D Transfer - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          95,
          60,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          95,
          60,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie quadri",
          "embq",
          "XL",
          100,
          60,
          0,
          "Full Colour Embroidery - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          100,
          60,
          4,
          "Embroidery - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          120,
          100,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Broderie point spécial",
          "emb",
          "XL",
          100,
          60,
          4,
          "Embroidery - Special Stitch - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          100,
          145,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          100,
          145,
          0,
          "DTG 3D - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          95,
          60,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "bas": {
      "name": "Bas devant",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "XL",
          200,
          120,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "XL",
          200,
          120,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          140,
          90,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          200,
          120,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "col": {
      "name": "Sous le col",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "Std",
          150,
          100,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          150,
          100,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          300,
          140,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          140,
          90,
          2,
          "3D Transfer - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          300,
          140,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          300,
          140,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          300,
          140,
          4,
          "Embroidery - XL"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "XL",
          150,
          100,
          0,
          "High Frequency Print - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          150,
          100,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          300,
          140,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "dd": {
      "name": "Dos côté droit",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          100,
          300,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          100,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          100,
          400,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          100,
          150,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          100,
          150,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          95,
          140,
          2,
          "3D Transfer - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          100,
          145,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          100,
          145,
          0,
          "DTG 3D - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          100,
          400,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          100,
          400,
          2,
          "3D Transfer - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          120,
          100,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          100,
          400,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          100,
          400,
          0,
          "DTG 3D - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          100,
          400,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "dg": {
      "name": "Dos côté gauche",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          100,
          300,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          100,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          100,
          400,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          100,
          150,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          100,
          150,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          95,
          140,
          2,
          "3D Transfer - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          100,
          145,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          100,
          145,
          0,
          "DTG 3D - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          100,
          400,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          100,
          400,
          2,
          "3D Transfer - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          120,
          100,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          100,
          400,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          100,
          400,
          0,
          "DTG 3D - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          100,
          400,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "dbas": {
      "name": "Bas du dos",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          300,
          300,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          210,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          200,
          120,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          300,
          400,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Broderie 3D",
          "emb3d",
          "Std",
          120,
          100,
          2,
          "Embroidery 3D -Std"
        ],
        [
          "Broderie point relief",
          "emb3d",
          "Std",
          100,
          100,
          4,
          "Embroidery - Raised Stitch - Std"
        ],
        [
          "Broderie point spécial",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Special Stitch - Std"
        ],
        [
          "Broderie fil coupé",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Cut Thread - Std"
        ],
        [
          "Broderie sequins",
          "sequins",
          "Std",
          100,
          100,
          1,
          "Embroidery - Sequins - Std"
        ],
        [
          "Écusson brodé",
          "patch",
          "Std",
          120,
          100,
          4,
          "Patch Embroidery - Std"
        ],
        [
          "Broderie quadri",
          "embq",
          "Std",
          200,
          120,
          0,
          "Full Colour Embroidery - Std"
        ],
        [
          "Broderie contour",
          "outline",
          "Std",
          120,
          100,
          1,
          "Embroidery - Outline - Std"
        ],
        [
          "Broderie découpe laser",
          "emb",
          "Std",
          100,
          100,
          4,
          "Embroidery - Laser Cut - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          145,
          100,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          145,
          100,
          0,
          "DTG 3D - Std"
        ],
        [
          "Embossage",
          "emboss",
          "Std",
          150,
          100,
          0,
          "Embossing - Std"
        ],
        [
          "Strass",
          "strass",
          "Std",
          150,
          100,
          2,
          "Strass - Std"
        ],
        [
          "Doming textile",
          "doming",
          "Std",
          140,
          90,
          0,
          "Textile Doming - Std"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "Std",
          150,
          100,
          0,
          "High Frequency Print - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          240,
          400,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Broderie quadri",
          "embq",
          "XL",
          250,
          250,
          0,
          "Full Colour Embroidery - XL"
        ],
        [
          "Broderie contour",
          "outline",
          "XL",
          160,
          150,
          1,
          "Embroidery - Outline - XL"
        ],
        [
          "Broderie découpe laser",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Laser Cut - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - XL"
        ],
        [
          "Broderie 3D",
          "emb3d",
          "XL",
          160,
          150,
          2,
          "3D Embroidery - XL"
        ],
        [
          "Broderie point relief",
          "emb3d",
          "XL",
          250,
          250,
          4,
          "Embroidery - Raised Stitch - XL"
        ],
        [
          "Broderie point spécial",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Special Stitch - XL"
        ],
        [
          "Broderie fil coupé",
          "emb",
          "XL",
          250,
          250,
          4,
          "Embroidery - Cut Thread - XL"
        ],
        [
          "Broderie sequins",
          "sequins",
          "XL",
          250,
          250,
          1,
          "Embroidery - Sequins - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          250,
          250,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          300,
          420,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          300,
          420,
          0,
          "DTG 3D - XL"
        ],
        [
          "Embossage avec transfert",
          "embossT",
          "XL",
          200,
          150,
          0,
          "Embossing with Transfer - XL"
        ],
        [
          "Embossage",
          "emboss",
          "XL",
          200,
          150,
          0,
          "Embossing - XL"
        ],
        [
          "Impression haute fréquence",
          "hf",
          "XL",
          200,
          150,
          0,
          "High Frequency Print - XL"
        ],
        [
          "Strass",
          "strass",
          "XL",
          200,
          300,
          2,
          "Strass - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          200,
          150,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          240,
          400,
          1,
          "Transfer Flex Special - XL"
        ],
        [
          "Embossage avec transfert",
          "embossT",
          "Std",
          150,
          100,
          0,
          "Embossing with Transfer - Std"
        ]
      ]
    },
    "ed": {
      "name": "Épaule droite",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          150,
          150,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          150,
          100,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          60,
          60,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          150,
          150,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          140,
          90,
          2,
          "3D Transfer - Std"
        ],
        [
          "Écusson brodé",
          "patch",
          "Std",
          60,
          60,
          4,
          "Patch Embroidery - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          145,
          100,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          145,
          100,
          0,
          "DTG 3D - Std"
        ],
        [
          "Doming textile",
          "doming",
          "Std",
          150,
          100,
          0,
          "Textile Doming - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          150,
          150,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          150,
          150,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          150,
          150,
          4,
          "Embroidery - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          150,
          150,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          150,
          150,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          150,
          150,
          0,
          "DTG 3D - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          200,
          150,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          150,
          150,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "eg": {
      "name": "Épaule gauche",
      "techs": [
        [
          "Impression textile",
          "print",
          "",
          150,
          150,
          3,
          "Textile Print"
        ],
        [
          "Transfert numérique",
          "transfer",
          "Std",
          150,
          100,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          60,
          60,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          150,
          150,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          150,
          100,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          140,
          90,
          2,
          "3D Transfer - Std"
        ],
        [
          "Écusson brodé",
          "patch",
          "Std",
          60,
          60,
          4,
          "Patch Embroidery - Std"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "Std",
          145,
          100,
          0,
          "DTG- Std"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "Std",
          145,
          100,
          0,
          "DTG 3D - Std"
        ],
        [
          "Doming textile",
          "doming",
          "Std",
          150,
          100,
          0,
          "Textile Doming - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          150,
          150,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          150,
          150,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          150,
          150,
          4,
          "Embroidery - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          150,
          150,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          150,
          150,
          0,
          "DTG - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          150,
          150,
          0,
          "DTG 3D - XL"
        ],
        [
          "Doming textile",
          "doming",
          "XL",
          200,
          150,
          0,
          "Textile Doming - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          150,
          150,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "mbd": {
      "name": "Bas de manche droite",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "XL",
          60,
          100,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "XL",
          60,
          100,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          60,
          100,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          35,
          55,
          4,
          "Embroidery - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          60,
          60,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          60,
          100,
          0,
          "DTG 3D - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          60,
          100,
          0,
          "DTG XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          60,
          100,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "mbg": {
      "name": "Bas de manche gauche",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "XL",
          60,
          100,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "XL",
          60,
          100,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          60,
          100,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          35,
          55,
          4,
          "Embroidery - XL"
        ],
        [
          "Écusson brodé",
          "patch",
          "XL",
          60,
          60,
          4,
          "Patch Embroidery - XL"
        ],
        [
          "Impression directe 3D",
          "dtg3d",
          "XL",
          60,
          100,
          0,
          "DTG 3D - XL"
        ],
        [
          "Impression directe (DTG)",
          "dtg",
          "XL",
          60,
          100,
          0,
          "DTG XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          60,
          100,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    },
    "pod": {
      "name": "Poignet droit",
      "techs": [
        [
          "Broderie",
          "emb",
          "XL",
          35,
          55,
          4,
          "Embroidery - XL"
        ]
      ]
    },
    "pog": {
      "name": "Poignet gauche",
      "techs": [
        [
          "Broderie",
          "emb",
          "XL",
          35,
          55,
          4,
          "Embroidery - XL"
        ]
      ]
    },
    "nuq": {"name": "Nuque", "techs": [["Transfert numérique", "transfer", "Std", 150, 100, 0, "Digital Transfer - Std"], ["Broderie", "emb", "Std", 100, 150, 4, "Embroidery - Std"], ["Transfert numérique", "transfer", "XL", 300, 140, 0, "Digital Transfer - XL"], ["Flex", "flex", "Std", 100, 150, 1, "Transfer Flex - Std"], ["Flocage velours", "flock", "Std", 100, 150, 1, "Flock Std"], ["Pailleté", "glitter", "Std", 100, 150, 1, "Glitter Std"], ["Transfert 3D", "t3d", "Std", 140, 90, 2, "3D Transfer - Std"], ["Holographique", "holo", "Std", 100, 150, 1, "Aurora/Holographic - Std"], ["Doming textile", "doming", "Std", 100, 150, 0, "Textile Doming - Std"], ["Impression haute fréquence", "hf", "Std", 100, 150, 0, "High Frequency Print - Std"], ["Flex", "flex", "XL", 300, 140, 1, "Transfer Flex - XL"], ["Transfert 3D", "t3d", "XL", 300, 140, 2, "3D Transfer - XL"], ["Flocage velours", "flock", "XL", 300, 140, 1, "Flock XL"], ["Holographique", "holo", "XL", 300, 140, 1, "Aurora/Holographic - XL"], ["Pailleté", "glitter", "XL", 300, 140, 1, "Glitter XL"], ["Broderie", "emb", "XL", 300, 140, 4, "Embroidery - XL"], ["Impression haute fréquence", "hf", "XL", 200, 150, 0, "High Frequency Print - XL"], ["Doming textile", "doming", "XL", 200, 150, 0, "Textile Doming - XL"]]},
    "cap": {
      "name": "Capuche",
      "techs": [
        [
          "Transfert numérique",
          "transfer",
          "Std",
          100,
          150,
          0,
          "Digital Transfer - Std"
        ],
        [
          "Broderie",
          "emb",
          "Std",
          60,
          100,
          4,
          "Embroidery - Std"
        ],
        [
          "Transfert numérique",
          "transfer",
          "XL",
          150,
          200,
          0,
          "Digital Transfer - XL"
        ],
        [
          "Flex",
          "flex",
          "Std",
          100,
          150,
          1,
          "Transfer Flex - Std"
        ],
        [
          "Flex spécial",
          "flex",
          "Std",
          100,
          150,
          1,
          "Transfer Flex Special - Std"
        ],
        [
          "Transfert 3D",
          "t3d",
          "Std",
          95,
          140,
          2,
          "3D Transfer - Std"
        ],
        [
          "Flex",
          "flex",
          "XL",
          150,
          200,
          1,
          "Transfer Flex - XL"
        ],
        [
          "Transfert 3D",
          "t3d",
          "XL",
          150,
          200,
          2,
          "3D Transfer - XL"
        ],
        [
          "Broderie",
          "emb",
          "XL",
          150,
          150,
          4,
          "Embroidery - XL"
        ],
        [
          "Flex spécial",
          "flex",
          "XL",
          150,
          200,
          1,
          "Transfer Flex Special - XL"
        ]
      ]
    }
  }
};
