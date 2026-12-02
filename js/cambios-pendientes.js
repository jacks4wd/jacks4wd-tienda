/* =====================================================================
   Jacks4WD - Cambios preparados fuera de la tienda (EN REVISION)
   Aparecen en Administrar > "Cambios en revision". Los clientes NO los ven
   hasta que el administrador pulsa "Aplicar todo".
   Campos por producto: id + nombre, aplicaA, precio, precios (por opcion),
   altura, descripcion, specs. "nuevos" = productos nuevos; "vehiculos" = vehiculos nuevos.
   ===================================================================== */
const CAMBIOS_PENDIENTES = [
    {
        "id":  "ome-precios-2026-12-01",
        "titulo":  "Old Man Emu: precios del 01-12-2026, nombres sin vehículo, fichas técnicas y medios kits",
        "fecha":  "2026-12-01",
        "nota":  "Precio Detal de la lista OME. Nombres sin el modelo del vehículo (debajo se muestra \"Para ...\" con los vehículos compatibles). Ficha técnica en los 141 kits. 29 medios kits OME nuevos (sin foto: se buscan después) y el vehículo Kia Tasman.",
        "vehiculos":  [
                          {
                              "id":  "veh-kia-tasman",
                              "foto":  "",
                              "marca":  "Kia",
                              "modelo":  "Tasman",
                              "generaciones":  [

                                               ]
                          }
                      ],
        "productos":  [
                          {
                              "id":  "ome-nitrocharger-meru-prado",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1340,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-2-autana",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precios":  {
                                              "2\"":  1505,
                                              "2\" Light":  1505,
                                              "3\"":  1531,
                                              "4\"":  1686,
                                              "5\"":  1696
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-fortuner-2006-2020-nacional-medium",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1350,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-fortuner-dubai-2016-on-medium",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1372,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-4runner-fj-2006-2010",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precio":  1340,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-4runner-2010-2024-prado-s150-medium",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precio":  1345,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-4runner-2025-con-mesetas-superiores",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger con Mesetas Superiores",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-lc250-2-2-8-diesel-medium",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precios":  {
                                              "2\" 2.8 Diesel Medium":  1597,
                                              "3\" Hybrid i-FORCE MAX":  2460
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-lc300-soft-medium",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precios":  {
                                              "Soft / Medium":  1470,
                                              "HD":  1546
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-lc200",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1424,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-hilux-nacional-kavak",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1953,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-hilux-revo-2016-on",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precios":  {
                                              "Estándar":  2168,
                                              "Con bolsas de aire":  3088,
                                              "Con bolsas de aire, módulo y kit espiche":  3543
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-tundra",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  2553,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-tundra-3-2022",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger 3\"",
                              "precio":  2521,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-tacoma-16-on",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precio":  1989,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-tacoma-2024-3",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger 3\"",
                              "precio":  1960,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-3-machito-s71-03-10",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus 3\"",
                              "precio":  2303,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-3-machito-s71-10-on-2-puertas",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus 3\"",
                              "precio":  2303,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-3-machito-s76-4-puertas",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus 3\"",
                              "precio":  2603,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-3-s78-y-s79-hembrita-long-van-10-on",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus 3\"",
                              "precio":  2790,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-machito-78-y-79-con-bolsas-de-aire",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger con Bolsas de Aire",
                              "precios":  {
                                              "Con bolsas de aire":  3690,
                                              "Con bolsas de aire, módulo y kit espiche":  4145
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-cherokee-liberty-kj",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1345,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-cherokee-liberty-kk",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1345,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-grand-cherokee-wk2-10-16",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1644,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "1.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-grand-cherokee-wk2-2016",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1734,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "1.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-grand-cherokee-wk-06-10",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1268,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-commander",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1268,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-rubicon-jk",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1430,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-rubicon-jl-4",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger 4\"",
                              "precio":  2557,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "4\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-montero-dakar",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precios":  {
                                              "Estándar":  1608,
                                              "Con gemelos":  1803
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-montero-sport-2004-2007",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1270,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-montero-sport-14-23",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1340,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-montero-limited",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precio":  1405,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-l200-soft",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus Soft",
                              "precio":  2219,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-patrol-3",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger Plus",
                              "precios":  {
                                              "3\"":  1620,
                                              "4\" HD (400 kg)":  1734
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\"–4\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-pathfinder",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1390,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-f250-f350",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger 2\"",
                              "precio":  1046,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-ford-ranger-2011-2023",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  2101,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-ford-ranger-my22-2024",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  2631,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-bronco",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  2081,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-kaicene-f70",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  2163,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-dongfeng",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1970,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-jimny-2-puertas-2018",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1583,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "1.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-nitrocharger-jimny-4-puertas-2023",
                              "nombre":  "Kit de Suspensión Old Man Emu Nitrocharger",
                              "precio":  1801,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu Nitrocharger"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                            },
                                            {
                                                "k":  "Vástago",
                                                "v":  "Cromado de 18 mm"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "1.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-fortuner-nacional",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4310,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-fortuner-dubai",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4452,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-4runner-2010-2024-fj-2010-2016",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4205,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-4runner-2025-con-mesetas-superiores",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51 con Mesetas Superiores",
                              "precio":  5181,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-prado-s150",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4170,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-lc250-2-2-8-diesel-medium",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precios":  {
                                              "2\" 2.8 Diesel Medium":  4532,
                                              "3\" Hybrid i-FORCE MAX":  5153
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-autana-2-3",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precios":  {
                                              "2-3\"":  4001,
                                              "4\"":  4156
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–4\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-land-cruiser-s200-roraima",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4248,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-lc300-soft",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51 Soft",
                              "precio":  4295,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-land-cruiser-s300",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4350,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-tundra-2022",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  5132,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-machito-s71",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4768,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-machito-s76",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  5068,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-hembrita-78-79",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precios":  {
                                              "Estándar":  5239,
                                              "Con bolsas de aire":  6139,
                                              "Con bolsas de aire, módulo y kit espiche":  6595
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-hilux-kavak",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4812,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-hilux-revo",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precios":  {
                                              "Estándar":  5258,
                                              "Con bolsas de aire":  6177,
                                              "Con bolsas de aire, módulo y kit espiche":  6633
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-tacoma-16-23",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4927,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-tacoma-2024",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  5177,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-tundra-07-21",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  5325,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-patrol-y61",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51 4\"",
                              "precio":  4229,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "4\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-rubicon-jl",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  4985,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-ranger-px3",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  5125,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-bp51-ranger-my22",
                              "nombre":  "Kit de Suspensión Old Man Emu BP-51",
                              "precio":  5293,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu BP-51"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                            },
                                            {
                                                "k":  "Ajuste",
                                                "v":  "Compresión y rebote externos e independientes"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-fortuner-dubai",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  2647,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-4runner-2003-fj-2006-2009",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  2615,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-4runner-10-24-prado-150-fj-2010",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  2615,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-4runner-2025-con-mesetas",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64 con Mesetas Superiores",
                              "precio":  3987,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-roraima-lc200-2007-2021-hd",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precios":  {
                                              "Estándar":  2665,
                                              "HD":  2683
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-lc250",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precios":  {
                                              "2\" 2.8 Diesel Medium":  2747,
                                              "3\" Hybrid i-FORCE MAX":  3927
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-lc300",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precios":  {
                                              "Estándar":  2660,
                                              "HD":  2751
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-hilux-revo",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precios":  {
                                              "Estándar":  3533,
                                              "HD":  3652,
                                              "Con bolsas de aire":  4452,
                                              "Con bolsas de aire, módulo y kit espiche":  4908
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-tacoma-16-23",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  3297,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-tacoma-2024",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64 3\"",
                              "precio":  4330,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-tundra-2022",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  3652,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-machito-s71",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  3743,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-machito-s76",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  4043,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-machito-78-79",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precios":  {
                                              "Estándar":  4215,
                                              "Con bolsas de aire":  5115,
                                              "Con bolsas de aire, módulo y kit espiche":  5570
                                          },
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-ranger-my22",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64",
                              "precio":  3712,
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "ome-mt64-everest-con-mesetas",
                              "nombre":  "Kit de Suspensión Old Man Emu MT64 con Mesetas Superiores",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Old Man Emu MT64"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con pistón de 64 mm"
                                            },
                                            {
                                                "k":  "Cuerpo",
                                                "v":  "Aluminio 6061 anodizado"
                                            },
                                            {
                                                "k":  "Calibración",
                                                "v":  "Fija de fábrica, pensada para carga y remolque"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "pmwu5q0qsl90cvj",
                              "nombre":  "Kit de Suspensión Dobinsons MRR",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRR"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-meru-prado",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-prado-serie-150",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-3in-autana-serie-80",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\"–6\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-fortuner-nacional",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-fortuner-dubai",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-4runner-4ta-generacion",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-4runner-5ta-generacion",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-fj-cruiser",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-hilux-nacional-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-hilux-revo-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons Twintube con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-4runner",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-fortuner-nacional",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-fj-cruiser",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-fortuner-dubai",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-prado-serie-150",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-hilux-nacional-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons IMS con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-hilux-revo-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons IMS con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-hilux-gr-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons IMS con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-tundra-2022",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-roraima-serie-200",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-land-cruiser-serie-250",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-machito-serie-71",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-machito-serie-76-4-puertas",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-hembrita-serie-78-79-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons IMS con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-grand-cherokee-wk2",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-ims-3in-autana-serie-80",
                              "nombre":  "Kit de Suspensión Dobinsons IMS",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons IMS"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito interno y pistón de 50 mm"
                                            },
                                            {
                                                "k":  "Mantenimiento",
                                                "v":  "Reconstruible y recalibrable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\"–6\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-4runner",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-fj-cruiser",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-fortuner-nacional",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-fortuner-dubai",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-meru-prado",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-3in-autana-serie-80",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\"–6\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-hilux-nacional-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons MRA con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-hilux-revo-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons MRA con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-hilux-gr-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons MRA con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-tundra-2022",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-roraima-serie-200",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-land-cruiser-serie-250",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-sequoia-2022",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-machito-serie-71",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-machito-serie-76-4-puertas",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-hembrita-serie-78-79-parabolica",
                              "nombre":  "Kit de Suspensión Dobinsons MRA con Ballestas Parabólicas",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-l200-2024",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-l200-2015-2025",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-jeep-rubicon-jl",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-mra-3in-nissan-patrol",
                              "nombre":  "Kit de Suspensión Dobinsons MRA",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons MRA"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo con depósito remoto, ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\"–6\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-qr-hilux-revo",
                              "nombre":  "Medio Kit Dobinsons Quick Ride Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-qr-hilux-nacional",
                              "nombre":  "Medio Kit Dobinsons Quick Ride Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "dob-twintube-qr-tundra-2007-2021",
                              "nombre":  "Medio Kit Dobinsons Quick Ride Twintube",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Dobinsons Twintube"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Bitubo con gas"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\"–3\""
                                            }
                                        ]
                          },
                          {
                              "id":  "pmwtzi6brfjd0im",
                              "nombre":  "Kit de Suspensión Bilstein 5100",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Bilstein 5100"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo de 46 mm con válvulas autoajustables"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "0\"–2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "pmwwe6t5alt88dd",
                              "nombre":  "Kit de Suspensión Bilstein B8 6112 / 5100",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Bilstein B8 6112 / 5100"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "eibach-all-terrain-grand-cherokee-wk2",
                              "nombre":  "Kit de Suspensión Eibach All-Terrain Lift",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Eibach All-Terrain Lift"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "eibach-pro-truck-lift-4runner-1999-2001-meru-prado",
                              "nombre":  "Kit de Suspensión Eibach Pro-Truck Lift",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Eibach Pro-Truck Lift"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo Pro-Truck Sport de 46 mm"
                                            },
                                            {
                                                "k":  "Espirales",
                                                "v":  "Eibach Pro-Lift"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "eibach-pro-truck-lift-stage2-hilux-revo",
                              "nombre":  "Kit de Suspensión Eibach Pro-Truck Lift Stage 2",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Eibach Pro-Truck Lift"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo Pro-Truck Sport de 46 mm"
                                            },
                                            {
                                                "k":  "Espirales",
                                                "v":  "Eibach Pro-Lift"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover Pro-Truck con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2.5\""
                                            }
                                        ]
                          },
                          {
                              "id":  "eibach-pro-truck-lift-stage1-roraima-s200",
                              "nombre":  "Kit de Suspensión Eibach Pro-Truck Lift Stage 1",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Eibach Pro-Truck Lift"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo Pro-Truck Sport de 46 mm"
                                            },
                                            {
                                                "k":  "Espirales",
                                                "v":  "Eibach Pro-Lift"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "1.75\""
                                            }
                                        ]
                          },
                          {
                              "id":  "eibach-pro-truck-lift-stage1-tundra-2007-2015",
                              "nombre":  "Kit de Suspensión Eibach Pro-Truck Lift Stage 1",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Eibach Pro-Truck Lift"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo Pro-Truck Sport de 46 mm"
                                            },
                                            {
                                                "k":  "Espirales",
                                                "v":  "Eibach Pro-Lift"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "2\""
                                            }
                                        ]
                          },
                          {
                              "id":  "eibach-pro-truck-lift-stage2-lc250-4runner-2025",
                              "nombre":  "Kit de Suspensión Eibach Pro-Truck Lift Stage 2",
                              "specs":  [
                                            {
                                                "k":  "Línea",
                                                "v":  "Eibach Pro-Truck Lift"
                                            },
                                            {
                                                "k":  "Amortiguadores",
                                                "v":  "Monotubo Pro-Truck Sport de 46 mm"
                                            },
                                            {
                                                "k":  "Espirales",
                                                "v":  "Eibach Pro-Lift"
                                            },
                                            {
                                                "k":  "Delanteros",
                                                "v":  "Coilover Pro-Truck con altura ajustable"
                                            },
                                            {
                                                "k":  "Elevación",
                                                "v":  "3\""
                                            }
                                        ]
                          }
                      ],
        "nuevos":  [
                       {
                           "id":  "ome-medio-nitro-hilux-kavak",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1269,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Hilux",
                                                   "genNombre":  "Hilux 7ma generacion \"Kavak (ve)\""
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores, espirales delanteros, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-hilux-revo",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1269,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Hilux",
                                                   "genNombre":  "Hilux 9na generacion (Revo-Adventure)"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores, espirales delanteros, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-tacoma-16",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"–2.5\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1237,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Tacoma",
                                                   "genNombre":  "Tacoma 2016–2023"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores, espirales delanteros, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\"–2.5\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-tundra",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"–2.5\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1324,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Tundra",
                                                   "genNombre":  "Tundra 2007–2021"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores, espirales delanteros, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\"–2.5\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-l200",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1060,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Mitsubishi",
                                                   "modelo":  "L200",
                                                   "genNombre":  "L200 2015–2025"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-l200-2024",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1229,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Mitsubishi",
                                                   "modelo":  "L200",
                                                   "genNombre":  "L200 2024 en adelante"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-kaicene",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1055,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Changan",
                                                   "modelo":  "Kaicene F70"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-dongfeng",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1060,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Dongfeng",
                                                   "modelo":  "Dongfeng Pick-up"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-ranger-px3",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1085,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Ford",
                                                   "modelo":  "Ranger",
                                                   "genNombre":  "Ranger PX3 2012–2022"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-nitro-ranger-2024",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu Nitrocharger",
                           "precio":  1250,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "nitrocharger",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Ford",
                                                   "modelo":  "Ranger",
                                                   "genNombre":  "Ranger MY22 2023 en adelante"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu Nitrocharger"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bitubo con gas nitrógeno, pistón de alto flujo y válvulas de 6 discos"
                                         },
                                         {
                                             "k":  "Vástago",
                                             "v":  "Cromado de 18 mm"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Válvulas ajustadas a los espirales o ballestas OME de cada vehículo"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-kavak",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4129,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Hilux",
                                                   "genNombre":  "Hilux 7ma generacion \"Kavak (ve)\""
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros, 2 fitting kits, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-revo",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4269,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Hilux",
                                                   "genNombre":  "Hilux 9na generacion (Revo-Adventure)"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros, 2 fitting kits, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-fortuner-dubai",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4135,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Fortuner",
                                                   "genNombre":  "Fortuner 2da gen. "
                                               },
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser FJ",
                                                   "genNombre":  "2026+"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-fortuner-nacional",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4015,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Fortuner",
                                                   "genNombre":  "Fortuner 1era gen. (Ve)"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-4runner-fj",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"–2.5\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  3920,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "4Runner",
                                                   "genNombre":  "5ta Generacion"
                                               },
                                               {
                                                   "anios":  [
                                                                 2010,
                                                                 2011,
                                                                 2012,
                                                                 2013,
                                                                 2014,
                                                                 2015,
                                                                 2016
                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "FJ Cruiser"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\"–2.5\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-autana",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"–4\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51 3-4\"",
                           "precio":  3070,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser S80"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\"–4\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-machito",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  3065,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [
                                                                 2002,
                                                                 2003,
                                                                 2004,
                                                                 2005,
                                                                 2006,
                                                                 2007,
                                                                 2008,
                                                                 2009
                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 70 series",
                                                   "genNombre":  "S71 \"Machito\" "
                                               },
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 70 series",
                                                   "genNombre":  "S76"
                                               },
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 70 series",
                                                   "genNombre":  "S79"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-roraima",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  3896,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser Serie 200"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-lc300",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  3965,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 300"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-tacoma",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4169,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Tacoma",
                                                   "genNombre":  "Tacoma 2016–2023"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros, 2 fitting kits, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-tundra",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4114,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Tundra",
                                                   "genNombre":  "Tundra 2007–2021"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros, 2 fitting kits, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-patrol",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "4\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51 4\"",
                           "precio":  3095,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Nissan",
                                                   "modelo":  "Patrol Y61"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "4\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-ranger-px3",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  4079,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Ford",
                                                   "modelo":  "Ranger",
                                                   "genNombre":  "Ranger PX3 2012–2022"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-bp51-ranger-my22",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu BP-51",
                           "precio":  3911,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "bp51",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Ford",
                                                   "modelo":  "Ranger",
                                                   "genNombre":  "Ranger MY22 2023 en adelante"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu BP-51"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Bypass interno de 51 mm con depósito remoto de aluminio"
                                         },
                                         {
                                             "k":  "Ajuste",
                                             "v":  "Compresión y rebote externos e independientes"
                                         },
                                         {
                                             "k":  "Delanteros",
                                             "v":  "Coilover con altura ajustable"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "2 coilovers delanteros, 2 amortiguadores traseros y 2 fitting kits"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-mt64-revo",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu MT64",
                           "precio":  2544,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "mt64",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Hilux",
                                                   "genNombre":  "Hilux 9na generacion (Revo-Adventure)"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu MT64"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Monotubo con pistón de 64 mm"
                                         },
                                         {
                                             "k":  "Cuerpo",
                                             "v":  "Aluminio 6061 anodizado"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Fija de fábrica, pensada para carga y remolque"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores, espirales delanteros, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-mt64-tacoma",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu MT64",
                           "precio":  2544,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "mt64",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Tacoma",
                                                   "genNombre":  "Tacoma 2016–2023"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu MT64"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Monotubo con pistón de 64 mm"
                                         },
                                         {
                                             "k":  "Cuerpo",
                                             "v":  "Aluminio 6061 anodizado"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Fija de fábrica, pensada para carga y remolque"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores, espirales delanteros, tacos y tornillos U"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-mt64-machito",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu MT64",
                           "precio":  2040,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "mt64",
                           "compatibles":  [
                                               {
                                                   "anios":  [
                                                                 2002,
                                                                 2003,
                                                                 2004,
                                                                 2005,
                                                                 2006,
                                                                 2007,
                                                                 2008,
                                                                 2009
                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 70 series",
                                                   "genNombre":  "S71 \"Machito\" "
                                               },
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 70 series",
                                                   "genNombre":  "S76"
                                               },
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Toyota",
                                                   "modelo":  "Land Cruiser 70 series",
                                                   "genNombre":  "S79"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu MT64"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Monotubo con pistón de 64 mm"
                                         },
                                         {
                                             "k":  "Cuerpo",
                                             "v":  "Aluminio 6061 anodizado"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Fija de fábrica, pensada para carga y remolque"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-mt64-ranger-my22",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu MT64",
                           "precio":  2330,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "mt64",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Ford",
                                                   "modelo":  "Ranger",
                                                   "genNombre":  "Ranger MY22 2023 en adelante"
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu MT64"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Monotubo con pistón de 64 mm"
                                         },
                                         {
                                             "k":  "Cuerpo",
                                             "v":  "Aluminio 6061 anodizado"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Fija de fábrica, pensada para carga y remolque"
                                         },
                                         {
                                             "k":  "Contenido",
                                             "v":  "4 amortiguadores y espirales delanteros"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       },
                       {
                           "id":  "ome-medio-mt64-tasman",
                           "foto":  "",
                           "marca":  "Old Man Emu",
                           "altura":  "2\"",
                           "nombre":  "Medio Kit de Suspensión Old Man Emu MT64",
                           "precio":  2355,
                           "opciones":  null,
                           "categoria":  "suspension",
                           "subcategoria":  "mt64",
                           "compatibles":  [
                                               {
                                                   "anios":  [

                                                             ],
                                                   "marca":  "Kia",
                                                   "modelo":  "Tasman",
                                                   "genNombre":  ""
                                               }
                                           ],
                           "descripcion":  "",
                           "specs":  [
                                         {
                                             "k":  "Línea",
                                             "v":  "Old Man Emu MT64"
                                         },
                                         {
                                             "k":  "Amortiguadores",
                                             "v":  "Monotubo con pistón de 64 mm"
                                         },
                                         {
                                             "k":  "Cuerpo",
                                             "v":  "Aluminio 6061 anodizado"
                                         },
                                         {
                                             "k":  "Calibración",
                                             "v":  "Fija de fábrica, pensada para carga y remolque"
                                         },
                                         {
                                             "k":  "Elevación",
                                             "v":  "2\""
                                         }
                                     ]
                       }
                   ]
    }
];
