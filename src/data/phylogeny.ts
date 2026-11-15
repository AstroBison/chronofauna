// GENERATED FILE — do not edit by hand.
// Regenerate with: node scripts/fetch-phylogeny.mjs
//
// Classification from the Paleobiology Database (https://paleobiodb.org),
// distributed under CC-BY. This is a cladogram: the branching order is sourced,
// but there are no branch lengths and sibling order carries no meaning.

export interface PhyloNode {
  /** Taxon name, e.g. "Theropoda". */
  name: string;
  /** PBDB's rank string — "genus", "family", "unranked clade", and so on. */
  rank: string;
  /** Names spliced out when an unbranching run was collapsed into this node. */
  via?: { name: string; rank: string }[];
  /** Set on tips that are a species on the timeline; keys into CREATURES. */
  creatureId?: string;
  children?: PhyloNode[];
}

export const PHYLOGENY: PhyloNode = {
  "name": "Vertebrata",
  "rank": "subphylum",
  "via": [
    {
      "name": "Gnathostomata",
      "rank": "superclass"
    },
    {
      "name": "Chordata",
      "rank": "phylum"
    }
  ],
  "children": [
    {
      "name": "Acanthodes",
      "rank": "genus",
      "via": [
        {
          "name": "Acanthodii",
          "rank": "class"
        },
        {
          "name": "Acanthodiformes",
          "rank": "order"
        },
        {
          "name": "Acanthodidae",
          "rank": "family"
        }
      ],
      "creatureId": "acanthodes"
    },
    {
      "name": "Chondrichthyes",
      "rank": "class",
      "children": [
        {
          "name": "Elasmobranchii",
          "rank": "infraclass",
          "children": [
            {
              "name": "Lamniformes",
              "rank": "order",
              "via": [
                {
                  "name": "Euselachii",
                  "rank": "unranked clade"
                },
                {
                  "name": "Neoselachii",
                  "rank": "unranked clade"
                },
                {
                  "name": "Galeomorphii",
                  "rank": "superorder"
                }
              ],
              "children": [
                {
                  "name": "Cretoxyrhina",
                  "rank": "genus",
                  "via": [
                    {
                      "name": "Cretoxyrhinidae",
                      "rank": "family"
                    }
                  ],
                  "creatureId": "cretoxyrhina"
                },
                {
                  "name": "Otodus megalodon",
                  "rank": "species",
                  "via": [
                    {
                      "name": "Otodontidae",
                      "rank": "family"
                    },
                    {
                      "name": "Otodus",
                      "rank": "genus"
                    }
                  ],
                  "creatureId": "megalodon"
                },
                {
                  "name": "Ptychodus",
                  "rank": "genus",
                  "via": [
                    {
                      "name": "Ptychodontidae",
                      "rank": "family"
                    }
                  ],
                  "creatureId": "ptychodus"
                },
                {
                  "name": "Squalicorax",
                  "rank": "genus",
                  "via": [
                    {
                      "name": "Anacoracidae",
                      "rank": "family"
                    }
                  ],
                  "creatureId": "squalicorax"
                }
              ]
            },
            {
              "name": "Orthacanthus",
              "rank": "genus",
              "via": [
                {
                  "name": "Xenacanthida",
                  "rank": "order"
                },
                {
                  "name": "Orthacanthidae",
                  "rank": "family"
                }
              ],
              "creatureId": "orthacanthus"
            }
          ]
        },
        {
          "name": "Helicoprion",
          "rank": "genus",
          "via": [
            {
              "name": "Holocephali",
              "rank": "subclass"
            },
            {
              "name": "Eugeneodontiformes",
              "rank": "order"
            },
            {
              "name": "Helicoprionidae",
              "rank": "family"
            }
          ],
          "creatureId": "helicoprion"
        }
      ]
    },
    {
      "name": "Osteichthyes",
      "rank": "class",
      "children": [
        {
          "name": "Actinopterygii",
          "rank": "subclass",
          "children": [
            {
              "name": "Saurichthys",
              "rank": "genus",
              "via": [
                {
                  "name": "Saurichthyiformes",
                  "rank": "order"
                },
                {
                  "name": "Saurichthyidae",
                  "rank": "family"
                }
              ],
              "creatureId": "saurichthys"
            },
            {
              "name": "Teleosteomorpha",
              "rank": "unranked clade",
              "via": [
                {
                  "name": "Actinopteri",
                  "rank": "infraclass"
                }
              ],
              "children": [
                {
                  "name": "Leedsichthys",
                  "rank": "genus",
                  "via": [
                    {
                      "name": "Aspidorhynchei",
                      "rank": "unranked clade"
                    },
                    {
                      "name": "Pachycormiformes",
                      "rank": "order"
                    },
                    {
                      "name": "Pachycormidae",
                      "rank": "family"
                    },
                    {
                      "name": "Asthenocorminae",
                      "rank": "subfamily"
                    }
                  ],
                  "creatureId": "leedsichthys"
                },
                {
                  "name": "Teleostei",
                  "rank": "unranked clade",
                  "children": [
                    {
                      "name": "Enchodus",
                      "rank": "genus",
                      "via": [
                        {
                          "name": "Clupeocephala",
                          "rank": "unranked clade"
                        },
                        {
                          "name": "Euteleosteomorpha",
                          "rank": "unranked clade"
                        },
                        {
                          "name": "Neoteleostei",
                          "rank": "unranked clade"
                        },
                        {
                          "name": "Eurypterygia",
                          "rank": "unranked clade"
                        },
                        {
                          "name": "Cyclosquamata",
                          "rank": "unranked clade"
                        },
                        {
                          "name": "Aulopiformes",
                          "rank": "order"
                        },
                        {
                          "name": "Alepisauroidei",
                          "rank": "suborder"
                        },
                        {
                          "name": "Alepisauroidea",
                          "rank": "superfamily"
                        },
                        {
                          "name": "Enchodontidae",
                          "rank": "family"
                        }
                      ],
                      "creatureId": "enchodus"
                    },
                    {
                      "name": "Xiphactinus",
                      "rank": "genus",
                      "via": [
                        {
                          "name": "Ichthyodectiformes",
                          "rank": "order"
                        },
                        {
                          "name": "Ichthyodectoidei",
                          "rank": "suborder"
                        },
                        {
                          "name": "Ichthyodectidae",
                          "rank": "family"
                        }
                      ],
                      "creatureId": "xiphactinus"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "name": "Sarcopterygii",
          "rank": "subclass",
          "children": [
            {
              "name": "Macropoma",
              "rank": "genus",
              "via": [
                {
                  "name": "Actinistia",
                  "rank": "infraclass"
                },
                {
                  "name": "Coelacanthiformes",
                  "rank": "order"
                },
                {
                  "name": "Latimerioidei",
                  "rank": "suborder"
                },
                {
                  "name": "Latimeriidae",
                  "rank": "family"
                },
                {
                  "name": "Latimeriinae",
                  "rank": "subfamily"
                }
              ],
              "creatureId": "macropoma"
            },
            {
              "name": "Tetrapoda",
              "rank": "unranked clade",
              "via": [
                {
                  "name": "Dipnotetrapodomorpha",
                  "rank": "subclass"
                },
                {
                  "name": "Tetrapodomorpha",
                  "rank": "subclass"
                }
              ],
              "children": [
                {
                  "name": "Amniota",
                  "rank": "unranked clade",
                  "via": [
                    {
                      "name": "Reptiliomorpha",
                      "rank": "unranked clade"
                    },
                    {
                      "name": "Anthracosauria",
                      "rank": "unranked clade"
                    },
                    {
                      "name": "Amphibiosauria",
                      "rank": "subclass"
                    },
                    {
                      "name": "Cotylosauria",
                      "rank": "unranked clade"
                    }
                  ],
                  "children": [
                    {
                      "name": "Mesosaurus",
                      "rank": "genus",
                      "via": [
                        {
                          "name": "Mesosauria",
                          "rank": "suborder"
                        },
                        {
                          "name": "Mesosauridae",
                          "rank": "family"
                        }
                      ],
                      "creatureId": "mesosaurus"
                    },
                    {
                      "name": "Reptilia",
                      "rank": "class",
                      "via": [
                        {
                          "name": "Sauropsida",
                          "rank": "unranked clade"
                        }
                      ],
                      "children": [
                        {
                          "name": "Eureptilia",
                          "rank": "subclass",
                          "children": [
                            {
                              "name": "Captorhinus",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Captorhinidae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "captorhinus"
                            },
                            {
                              "name": "Diapsida",
                              "rank": "unranked clade",
                              "via": [
                                {
                                  "name": "Romeriida",
                                  "rank": "unranked clade"
                                }
                              ],
                              "children": [
                                {
                                  "name": "Araeoscelis",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Araeoscelidia",
                                      "rank": "unranked clade"
                                    },
                                    {
                                      "name": "Araeoscelidae",
                                      "rank": "family"
                                    }
                                  ],
                                  "creatureId": "araeoscelis"
                                },
                                {
                                  "name": "Archosauromorpha",
                                  "rank": "unranked clade",
                                  "children": [
                                    {
                                      "name": "Archelon",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Archelosauria",
                                          "rank": "unranked clade"
                                        },
                                        {
                                          "name": "Pantestudines",
                                          "rank": "unranked clade"
                                        },
                                        {
                                          "name": "Testudinata",
                                          "rank": "unranked clade"
                                        },
                                        {
                                          "name": "Testudines",
                                          "rank": "order"
                                        },
                                        {
                                          "name": "Cryptodira",
                                          "rank": "suborder"
                                        },
                                        {
                                          "name": "Chelonioidea",
                                          "rank": "superfamily"
                                        },
                                        {
                                          "name": "Protostegidae",
                                          "rank": "family"
                                        }
                                      ],
                                      "creatureId": "archelon"
                                    },
                                    {
                                      "name": "Archosauriformes",
                                      "rank": "unranked clade",
                                      "via": [
                                        {
                                          "name": "Crocopoda",
                                          "rank": "unranked clade"
                                        }
                                      ],
                                      "children": [
                                        {
                                          "name": "Archosauria",
                                          "rank": "unranked clade",
                                          "via": [
                                            {
                                              "name": "Eucrocopoda",
                                              "rank": "unranked clade"
                                            }
                                          ],
                                          "children": [
                                            {
                                              "name": "Ornithodira",
                                              "rank": "unranked clade",
                                              "via": [
                                                {
                                                  "name": "Avemetatarsalia",
                                                  "rank": "informal"
                                                }
                                              ],
                                              "children": [
                                                {
                                                  "name": "Dinosauria",
                                                  "rank": "unranked clade",
                                                  "via": [
                                                    {
                                                      "name": "Dinosauromorpha",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Dinosauriformes",
                                                      "rank": "unranked clade"
                                                    }
                                                  ],
                                                  "children": [
                                                    {
                                                      "name": "Ornithischia",
                                                      "rank": "unranked clade",
                                                      "children": [
                                                        {
                                                          "name": "Neornithischia",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Cerapoda",
                                                              "rank": "unranked clade",
                                                              "via": [
                                                                {
                                                                  "name": "Pyrodontia",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Marginocephalia",
                                                                  "rank": "unranked clade",
                                                                  "children": [
                                                                    {
                                                                      "name": "Ceratopsia",
                                                                      "rank": "suborder",
                                                                      "children": [
                                                                        {
                                                                          "name": "Ceratopsidae",
                                                                          "rank": "family",
                                                                          "children": [
                                                                            {
                                                                              "name": "Centrosaurinae",
                                                                              "rank": "subfamily",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Centrosaurini",
                                                                                  "rank": "unranked clade",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Centrosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "centrosaurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Styracosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "styracosaurus"
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Nasutoceratops",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Nasutoceratopsini",
                                                                                      "rank": "unranked clade"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "nasutoceratops"
                                                                                },
                                                                                {
                                                                                  "name": "Pachyrhinosaurus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Pachyrhinosaurini",
                                                                                      "rank": "unranked clade"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "pachyrhinosaurus"
                                                                                },
                                                                                {
                                                                                  "name": "Sinoceratops",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "sinoceratops"
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Chasmosaurinae",
                                                                              "rank": "subfamily",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Chasmosaurus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "chasmosaurus"
                                                                                },
                                                                                {
                                                                                  "name": "Kosmoceratops",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "kosmoceratops"
                                                                                },
                                                                                {
                                                                                  "name": "Pentaceratops",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "pentaceratops"
                                                                                },
                                                                                {
                                                                                  "name": "Triceratopsini",
                                                                                  "rank": "unranked clade",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Torosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "torosaurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Triceratops",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "triceratops"
                                                                                    }
                                                                                  ]
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Protoceratops",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Neoceratopsia",
                                                                              "rank": "infraorder"
                                                                            },
                                                                            {
                                                                              "name": "Coronosauria",
                                                                              "rank": "unranked clade"
                                                                            },
                                                                            {
                                                                              "name": "Protoceratopsidae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "protoceratops"
                                                                        },
                                                                        {
                                                                          "name": "Psittacosaurus",
                                                                          "rank": "genus",
                                                                          "creatureId": "psittacosaurus"
                                                                        }
                                                                      ]
                                                                    },
                                                                    {
                                                                      "name": "Eupachycephalosauria",
                                                                      "rank": "unranked clade",
                                                                      "via": [
                                                                        {
                                                                          "name": "Pachycephalosauria",
                                                                          "rank": "suborder"
                                                                        }
                                                                      ],
                                                                      "children": [
                                                                        {
                                                                          "name": "Pachycephalosaurus",
                                                                          "rank": "genus",
                                                                          "creatureId": "pachycephalosaurus"
                                                                        },
                                                                        {
                                                                          "name": "Stegoceras",
                                                                          "rank": "genus",
                                                                          "creatureId": "stegoceras"
                                                                        }
                                                                      ]
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Ornithopoda",
                                                                  "rank": "suborder",
                                                                  "children": [
                                                                    {
                                                                      "name": "Hypsilophodon",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Hypsilophodontidae",
                                                                          "rank": "family"
                                                                        }
                                                                      ],
                                                                      "creatureId": "hypsilophodon"
                                                                    },
                                                                    {
                                                                      "name": "Iguanodontia",
                                                                      "rank": "infraorder",
                                                                      "children": [
                                                                        {
                                                                          "name": "Euiguanodontia",
                                                                          "rank": "unranked clade",
                                                                          "children": [
                                                                            {
                                                                              "name": "Dryomorpha",
                                                                              "rank": "unranked clade",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Ankylopollexia",
                                                                                  "rank": "unranked clade",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Camptosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "camptosaurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Hadrosauridae",
                                                                                      "rank": "family",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Styracosterna",
                                                                                          "rank": "unranked clade"
                                                                                        },
                                                                                        {
                                                                                          "name": "Hadrosauriformes",
                                                                                          "rank": "unranked clade"
                                                                                        },
                                                                                        {
                                                                                          "name": "Hadrosauroidea",
                                                                                          "rank": "unranked clade"
                                                                                        }
                                                                                      ],
                                                                                      "children": [
                                                                                        {
                                                                                          "name": "Hadrosaurinae",
                                                                                          "rank": "subfamily",
                                                                                          "children": [
                                                                                            {
                                                                                              "name": "Edmontosaurus",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Edmontosaurini",
                                                                                                  "rank": "tribe"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "edmontosaurus"
                                                                                            },
                                                                                            {
                                                                                              "name": "Gryposaurus",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Kritosaurini",
                                                                                                  "rank": "tribe"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "gryposaurus"
                                                                                            },
                                                                                            {
                                                                                              "name": "Maiasaura",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Brachylophosaurini",
                                                                                                  "rank": "unranked clade"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "maiasaura"
                                                                                            },
                                                                                            {
                                                                                              "name": "Saurolophus",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Saurolophini",
                                                                                                  "rank": "tribe"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "saurolophus"
                                                                                            }
                                                                                          ]
                                                                                        },
                                                                                        {
                                                                                          "name": "Lambeosaurinae",
                                                                                          "rank": "subfamily",
                                                                                          "children": [
                                                                                            {
                                                                                              "name": "Corythosaurini",
                                                                                              "rank": "tribe",
                                                                                              "children": [
                                                                                                {
                                                                                                  "name": "Corythosaurus",
                                                                                                  "rank": "genus",
                                                                                                  "creatureId": "corythosaurus"
                                                                                                },
                                                                                                {
                                                                                                  "name": "Lambeosaurus",
                                                                                                  "rank": "genus",
                                                                                                  "creatureId": "lambeosaurus"
                                                                                                }
                                                                                              ]
                                                                                            },
                                                                                            {
                                                                                              "name": "Parasaurolophus",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Parasaurolophini",
                                                                                                  "rank": "tribe"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "parasaurolophus"
                                                                                            }
                                                                                          ]
                                                                                        }
                                                                                      ]
                                                                                    },
                                                                                    {
                                                                                      "name": "Iguanodon",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "iguanodon"
                                                                                    },
                                                                                    {
                                                                                      "name": "Ouranosaurus",
                                                                                      "rank": "genus",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Neoiguanodontia",
                                                                                          "rank": "unranked clade"
                                                                                        }
                                                                                      ],
                                                                                      "creatureId": "ouranosaurus"
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Dryosaurus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Dryosauridae",
                                                                                      "rank": "family"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "dryosaurus"
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Muttaburrasaurus",
                                                                              "rank": "genus",
                                                                              "via": [
                                                                                {
                                                                                  "name": "Elasmaria",
                                                                                  "rank": "unranked clade"
                                                                                }
                                                                              ],
                                                                              "creatureId": "muttaburrasaurus"
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Mantellisaurus",
                                                                          "rank": "genus",
                                                                          "creatureId": "mantellisaurus"
                                                                        },
                                                                        {
                                                                          "name": "Tenontosaurus",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Rhabdodontomorpha",
                                                                              "rank": "unranked clade"
                                                                            },
                                                                            {
                                                                              "name": "Tenontosauridae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "tenontosaurus"
                                                                        }
                                                                      ]
                                                                    }
                                                                  ]
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Thescelosaurus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Thescelosauridae",
                                                                  "rank": "family"
                                                                },
                                                                {
                                                                  "name": "Thescelosaurinae",
                                                                  "rank": "subfamily"
                                                                }
                                                              ],
                                                              "creatureId": "thescelosaurus"
                                                            }
                                                          ]
                                                        },
                                                        {
                                                          "name": "Prionodontia",
                                                          "rank": "unranked clade",
                                                          "via": [
                                                            {
                                                              "name": "Parapredentata",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Saphornithischia",
                                                              "rank": "unranked clade"
                                                            }
                                                          ],
                                                          "children": [
                                                            {
                                                              "name": "Heterodontosaurus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Heterodontosauridae",
                                                                  "rank": "family"
                                                                },
                                                                {
                                                                  "name": "Heterodontosaurinae",
                                                                  "rank": "subfamily"
                                                                }
                                                              ],
                                                              "creatureId": "heterodontosaurus"
                                                            },
                                                            {
                                                              "name": "Thyreophoroidea",
                                                              "rank": "superfamily",
                                                              "via": [
                                                                {
                                                                  "name": "Genasauria",
                                                                  "rank": "unranked clade"
                                                                },
                                                                {
                                                                  "name": "Thyreophora",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Eurypoda",
                                                                  "rank": "unranked clade",
                                                                  "children": [
                                                                    {
                                                                      "name": "Euankylosauria",
                                                                      "rank": "unranked clade",
                                                                      "via": [
                                                                        {
                                                                          "name": "Ankylosauria",
                                                                          "rank": "unranked clade"
                                                                        }
                                                                      ],
                                                                      "children": [
                                                                        {
                                                                          "name": "Ankylosaurinae",
                                                                          "rank": "subfamily",
                                                                          "via": [
                                                                            {
                                                                              "name": "Ankylosauridae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "children": [
                                                                            {
                                                                              "name": "Ankylosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "ankylosaurus"
                                                                            },
                                                                            {
                                                                              "name": "Euoplocephalus",
                                                                              "rank": "genus",
                                                                              "via": [
                                                                                {
                                                                                  "name": "Euoplocephalini",
                                                                                  "rank": "tribe"
                                                                                }
                                                                              ],
                                                                              "creatureId": "euoplocephalus"
                                                                            },
                                                                            {
                                                                              "name": "Pinacosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "pinacosaurus"
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Nodosauridae",
                                                                          "rank": "family",
                                                                          "children": [
                                                                            {
                                                                              "name": "Borealopelta",
                                                                              "rank": "genus",
                                                                              "creatureId": "borealopelta"
                                                                            },
                                                                            {
                                                                              "name": "Edmontonia",
                                                                              "rank": "genus",
                                                                              "creatureId": "edmontonia"
                                                                            },
                                                                            {
                                                                              "name": "Gastonia",
                                                                              "rank": "genus",
                                                                              "creatureId": "gastonia"
                                                                            },
                                                                            {
                                                                              "name": "Sauropelta",
                                                                              "rank": "genus",
                                                                              "creatureId": "sauropelta"
                                                                            }
                                                                          ]
                                                                        }
                                                                      ]
                                                                    },
                                                                    {
                                                                      "name": "Stegosauria",
                                                                      "rank": "unranked clade",
                                                                      "children": [
                                                                        {
                                                                          "name": "Huayangosaurus",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Huayangosauridae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "huayangosaurus"
                                                                        },
                                                                        {
                                                                          "name": "Stegosauridae",
                                                                          "rank": "family",
                                                                          "children": [
                                                                            {
                                                                              "name": "Neostegosauria",
                                                                              "rank": "unranked clade",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Dacentrurinae",
                                                                                  "rank": "subfamily",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Dacentrurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "dacentrurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Kentrosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "kentrosaurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Miragaia",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "miragaia"
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Stegosaurus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Stegosaurinae",
                                                                                      "rank": "subfamily"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "stegosaurus"
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Tuojiangosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "tuojiangosaurus"
                                                                            }
                                                                          ]
                                                                        }
                                                                      ]
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Scelidosaurus",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Scelidosauridae",
                                                                      "rank": "family"
                                                                    }
                                                                  ],
                                                                  "creatureId": "scelidosaurus"
                                                                }
                                                              ]
                                                            }
                                                          ]
                                                        }
                                                      ]
                                                    },
                                                    {
                                                      "name": "Saurischia",
                                                      "rank": "unranked clade",
                                                      "children": [
                                                        {
                                                          "name": "Herrerasaurus",
                                                          "rank": "genus",
                                                          "via": [
                                                            {
                                                              "name": "Herrerasauridae",
                                                              "rank": "family"
                                                            }
                                                          ],
                                                          "creatureId": "herrerasaurus"
                                                        },
                                                        {
                                                          "name": "Sauropodomorpha",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Eoraptor",
                                                              "rank": "genus",
                                                              "creatureId": "eoraptor"
                                                            },
                                                            {
                                                              "name": "Massopoda",
                                                              "rank": "unranked clade",
                                                              "children": [
                                                                {
                                                                  "name": "Massospondylidae",
                                                                  "rank": "family",
                                                                  "children": [
                                                                    {
                                                                      "name": "Lufengosaurus",
                                                                      "rank": "genus",
                                                                      "creatureId": "lufengosaurus"
                                                                    },
                                                                    {
                                                                      "name": "Massospondylus",
                                                                      "rank": "genus",
                                                                      "creatureId": "massospondylus"
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Riojasaurus",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Riojasauridae",
                                                                      "rank": "unranked clade"
                                                                    }
                                                                  ],
                                                                  "creatureId": "riojasaurus"
                                                                },
                                                                {
                                                                  "name": "Sauropodiformes",
                                                                  "rank": "unranked clade",
                                                                  "children": [
                                                                    {
                                                                      "name": "Mussaurus",
                                                                      "rank": "genus",
                                                                      "creatureId": "mussaurus"
                                                                    },
                                                                    {
                                                                      "name": "Sauropoda",
                                                                      "rank": "unranked clade",
                                                                      "children": [
                                                                        {
                                                                          "name": "Gravisauria",
                                                                          "rank": "unranked clade",
                                                                          "children": [
                                                                            {
                                                                              "name": "Cetiosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "cetiosaurus"
                                                                            },
                                                                            {
                                                                              "name": "Eusauropoda",
                                                                              "rank": "unranked clade",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Jobaria",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "jobaria"
                                                                                },
                                                                                {
                                                                                  "name": "Mamenchisaurus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Mamenchisauridae",
                                                                                      "rank": "unranked clade"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "mamenchisaurus"
                                                                                },
                                                                                {
                                                                                  "name": "Neosauropoda",
                                                                                  "rank": "unranked clade",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Diplodocimorpha",
                                                                                      "rank": "unranked clade",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Diplodocoidea",
                                                                                          "rank": "unranked clade"
                                                                                        }
                                                                                      ],
                                                                                      "children": [
                                                                                        {
                                                                                          "name": "Flagellicaudata",
                                                                                          "rank": "unranked clade",
                                                                                          "children": [
                                                                                            {
                                                                                              "name": "Amargasaurus",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Dicraeosauridae",
                                                                                                  "rank": "unranked clade"
                                                                                                },
                                                                                                {
                                                                                                  "name": "Dicraeosaurinae",
                                                                                                  "rank": "unranked clade"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "amargasaurus"
                                                                                            },
                                                                                            {
                                                                                              "name": "Diplodocidae",
                                                                                              "rank": "unranked clade",
                                                                                              "children": [
                                                                                                {
                                                                                                  "name": "Apatosaurus",
                                                                                                  "rank": "genus",
                                                                                                  "via": [
                                                                                                    {
                                                                                                      "name": "Apatosaurinae",
                                                                                                      "rank": "subfamily"
                                                                                                    }
                                                                                                  ],
                                                                                                  "creatureId": "apatosaurus"
                                                                                                },
                                                                                                {
                                                                                                  "name": "Diplodocus",
                                                                                                  "rank": "genus",
                                                                                                  "via": [
                                                                                                    {
                                                                                                      "name": "Diplodocinae",
                                                                                                      "rank": "unranked clade"
                                                                                                    }
                                                                                                  ],
                                                                                                  "creatureId": "diplodocus"
                                                                                                }
                                                                                              ]
                                                                                            }
                                                                                          ]
                                                                                        },
                                                                                        {
                                                                                          "name": "Nigersaurus",
                                                                                          "rank": "genus",
                                                                                          "via": [
                                                                                            {
                                                                                              "name": "Rebbachisauridae",
                                                                                              "rank": "unranked clade"
                                                                                            },
                                                                                            {
                                                                                              "name": "Khebbashia",
                                                                                              "rank": "unranked clade"
                                                                                            },
                                                                                            {
                                                                                              "name": "Rebbachisaurinae",
                                                                                              "rank": "unranked clade"
                                                                                            }
                                                                                          ],
                                                                                          "creatureId": "nigersaurus"
                                                                                        }
                                                                                      ]
                                                                                    },
                                                                                    {
                                                                                      "name": "Macronaria",
                                                                                      "rank": "unranked clade",
                                                                                      "children": [
                                                                                        {
                                                                                          "name": "Camarasauromorpha",
                                                                                          "rank": "unranked clade",
                                                                                          "children": [
                                                                                            {
                                                                                              "name": "Camarasaurus",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Camarasauridae",
                                                                                                  "rank": "family"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "camarasaurus"
                                                                                            },
                                                                                            {
                                                                                              "name": "Europasaurus",
                                                                                              "rank": "genus",
                                                                                              "creatureId": "europasaurus"
                                                                                            }
                                                                                          ]
                                                                                        },
                                                                                        {
                                                                                          "name": "Titanosauriformes",
                                                                                          "rank": "unranked clade",
                                                                                          "children": [
                                                                                            {
                                                                                              "name": "Brachiosauridae",
                                                                                              "rank": "family",
                                                                                              "children": [
                                                                                                {
                                                                                                  "name": "Brachiosaurus",
                                                                                                  "rank": "genus",
                                                                                                  "creatureId": "brachiosaurus"
                                                                                                },
                                                                                                {
                                                                                                  "name": "Giraffatitan",
                                                                                                  "rank": "genus",
                                                                                                  "creatureId": "giraffatitan"
                                                                                                }
                                                                                              ]
                                                                                            },
                                                                                            {
                                                                                              "name": "Somphospondyli",
                                                                                              "rank": "unranked clade",
                                                                                              "children": [
                                                                                                {
                                                                                                  "name": "Sauroposeidon",
                                                                                                  "rank": "genus",
                                                                                                  "creatureId": "sauroposeidon"
                                                                                                },
                                                                                                {
                                                                                                  "name": "Titanosauria",
                                                                                                  "rank": "unranked clade",
                                                                                                  "children": [
                                                                                                    {
                                                                                                      "name": "Eutitanosauria",
                                                                                                      "rank": "unranked clade",
                                                                                                      "children": [
                                                                                                        {
                                                                                                          "name": "Argentinosaurus",
                                                                                                          "rank": "genus",
                                                                                                          "creatureId": "argentinosaurus"
                                                                                                        },
                                                                                                        {
                                                                                                          "name": "Dreadnoughtus",
                                                                                                          "rank": "genus",
                                                                                                          "creatureId": "dreadnoughtus"
                                                                                                        },
                                                                                                        {
                                                                                                          "name": "Patagotitan",
                                                                                                          "rank": "genus",
                                                                                                          "creatureId": "patagotitan"
                                                                                                        }
                                                                                                      ]
                                                                                                    },
                                                                                                    {
                                                                                                      "name": "Saltasauroidea",
                                                                                                      "rank": "superfamily",
                                                                                                      "via": [
                                                                                                        {
                                                                                                          "name": "Lithostrotia",
                                                                                                          "rank": "unranked clade"
                                                                                                        }
                                                                                                      ],
                                                                                                      "children": [
                                                                                                        {
                                                                                                          "name": "Rapetosaurus",
                                                                                                          "rank": "genus",
                                                                                                          "creatureId": "rapetosaurus"
                                                                                                        },
                                                                                                        {
                                                                                                          "name": "Saltasaurinae",
                                                                                                          "rank": "subfamily",
                                                                                                          "via": [
                                                                                                            {
                                                                                                              "name": "Lohuecosauria",
                                                                                                              "rank": "unranked clade"
                                                                                                            },
                                                                                                            {
                                                                                                              "name": "Saltasauridae",
                                                                                                              "rank": "unranked clade"
                                                                                                            }
                                                                                                          ],
                                                                                                          "children": [
                                                                                                            {
                                                                                                              "name": "Alamosaurus",
                                                                                                              "rank": "genus",
                                                                                                              "creatureId": "alamosaurus"
                                                                                                            },
                                                                                                            {
                                                                                                              "name": "Saltasaurus",
                                                                                                              "rank": "genus",
                                                                                                              "via": [
                                                                                                                {
                                                                                                                  "name": "Saltasaurini",
                                                                                                                  "rank": "tribe"
                                                                                                                }
                                                                                                              ],
                                                                                                              "creatureId": "saltasaurus"
                                                                                                            }
                                                                                                          ]
                                                                                                        }
                                                                                                      ]
                                                                                                    }
                                                                                                  ]
                                                                                                }
                                                                                              ]
                                                                                            }
                                                                                          ]
                                                                                        }
                                                                                      ]
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Patagosaurus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Cetiosauridae",
                                                                                      "rank": "family"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "patagosaurus"
                                                                                },
                                                                                {
                                                                                  "name": "Shunosaurus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "shunosaurus"
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Isanosaurus",
                                                                          "rank": "genus",
                                                                          "creatureId": "isanosaurus"
                                                                        }
                                                                      ]
                                                                    }
                                                                  ]
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Plateosaurus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Plateosauridae",
                                                                  "rank": "family"
                                                                }
                                                              ],
                                                              "creatureId": "plateosaurus"
                                                            }
                                                          ]
                                                        }
                                                      ]
                                                    },
                                                    {
                                                      "name": "Theropoda",
                                                      "rank": "unranked clade",
                                                      "children": [
                                                        {
                                                          "name": "Neotheropoda",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Averostra",
                                                              "rank": "unranked clade",
                                                              "children": [
                                                                {
                                                                  "name": "Ceratosauria",
                                                                  "rank": "suborder",
                                                                  "children": [
                                                                    {
                                                                      "name": "Abelisauridae",
                                                                      "rank": "family",
                                                                      "children": [
                                                                        {
                                                                          "name": "Furileusauria",
                                                                          "rank": "unranked clade",
                                                                          "via": [
                                                                            {
                                                                              "name": "Brachyrostra",
                                                                              "rank": "unranked clade"
                                                                            }
                                                                          ],
                                                                          "children": [
                                                                            {
                                                                              "name": "Abelisaurus",
                                                                              "rank": "genus",
                                                                              "via": [
                                                                                {
                                                                                  "name": "Abelisaurinae",
                                                                                  "rank": "subfamily"
                                                                                }
                                                                              ],
                                                                              "creatureId": "abelisaurus"
                                                                            },
                                                                            {
                                                                              "name": "Carnotaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "carnotaurus"
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Majungasaurus",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Carnotaurinae",
                                                                              "rank": "subfamily"
                                                                            },
                                                                            {
                                                                              "name": "Majungasaurini",
                                                                              "rank": "tribe"
                                                                            }
                                                                          ],
                                                                          "creatureId": "majungasaurus"
                                                                        }
                                                                      ]
                                                                    },
                                                                    {
                                                                      "name": "Ceratosaurus",
                                                                      "rank": "genus",
                                                                      "creatureId": "ceratosaurus"
                                                                    },
                                                                    {
                                                                      "name": "Elaphrosaurus",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Noasauridae",
                                                                          "rank": "family"
                                                                        },
                                                                        {
                                                                          "name": "Elaphrosaurinae",
                                                                          "rank": "subfamily"
                                                                        }
                                                                      ],
                                                                      "creatureId": "elaphrosaurus"
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Tetanurae",
                                                                  "rank": "unranked clade",
                                                                  "children": [
                                                                    {
                                                                      "name": "Allosauroidea",
                                                                      "rank": "superfamily",
                                                                      "children": [
                                                                        {
                                                                          "name": "Allosaurus",
                                                                          "rank": "genus",
                                                                          "creatureId": "allosaurus"
                                                                        },
                                                                        {
                                                                          "name": "Carcharodontosauridae",
                                                                          "rank": "family",
                                                                          "children": [
                                                                            {
                                                                              "name": "Acrocanthosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "acrocanthosaurus"
                                                                            },
                                                                            {
                                                                              "name": "Carcharodontosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "carcharodontosaurus"
                                                                            },
                                                                            {
                                                                              "name": "Concavenator",
                                                                              "rank": "genus",
                                                                              "creatureId": "concavenator"
                                                                            },
                                                                            {
                                                                              "name": "Giganotosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "giganotosaurus"
                                                                            },
                                                                            {
                                                                              "name": "Mapusaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "mapusaurus"
                                                                            },
                                                                            {
                                                                              "name": "Tyrannotitan",
                                                                              "rank": "genus",
                                                                              "via": [
                                                                                {
                                                                                  "name": "Carcharodontosaurinae",
                                                                                  "rank": "subfamily"
                                                                                },
                                                                                {
                                                                                  "name": "Giganotosaurini",
                                                                                  "rank": "tribe"
                                                                                }
                                                                              ],
                                                                              "creatureId": "tyrannotitan"
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Metriacanthosaurinae",
                                                                          "rank": "subfamily",
                                                                          "via": [
                                                                            {
                                                                              "name": "Metriacanthosauridae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "children": [
                                                                            {
                                                                              "name": "Metriacanthosaurus",
                                                                              "rank": "genus",
                                                                              "creatureId": "metriacanthosaurus"
                                                                            },
                                                                            {
                                                                              "name": "Sinraptor",
                                                                              "rank": "genus",
                                                                              "creatureId": "sinraptor"
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Monolophosaurus",
                                                                          "rank": "genus",
                                                                          "creatureId": "monolophosaurus"
                                                                        },
                                                                        {
                                                                          "name": "Neovenator",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Neovenatoridae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "neovenator"
                                                                        }
                                                                      ]
                                                                    },
                                                                    {
                                                                      "name": "Coelurosauria",
                                                                      "rank": "unranked clade",
                                                                      "children": [
                                                                        {
                                                                          "name": "Compsognathus",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Compsognathidae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "compsognathus"
                                                                        },
                                                                        {
                                                                          "name": "Maniraptora",
                                                                          "rank": "unranked clade",
                                                                          "children": [
                                                                            {
                                                                              "name": "Archaeopteryx",
                                                                              "rank": "genus",
                                                                              "via": [
                                                                                {
                                                                                  "name": "Avialae",
                                                                                  "rank": "unranked clade"
                                                                                }
                                                                              ],
                                                                              "creatureId": "archaeopteryx"
                                                                            },
                                                                            {
                                                                              "name": "Oviraptorosauria",
                                                                              "rank": "infraorder",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Caenagnathidae",
                                                                                  "rank": "family",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Anzu",
                                                                                      "rank": "genus",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Caenagnathinae",
                                                                                          "rank": "subfamily"
                                                                                        }
                                                                                      ],
                                                                                      "creatureId": "anzu"
                                                                                    },
                                                                                    {
                                                                                      "name": "Gigantoraptor",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "gigantoraptor"
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Oviraptoridae",
                                                                                  "rank": "family",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Citipati",
                                                                                      "rank": "genus",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Citipatinae",
                                                                                          "rank": "subfamily"
                                                                                        }
                                                                                      ],
                                                                                      "creatureId": "citipati"
                                                                                    },
                                                                                    {
                                                                                      "name": "Oviraptor",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "oviraptor"
                                                                                    }
                                                                                  ]
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Paraves",
                                                                              "rank": "unranked clade",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Deinonychosauria",
                                                                                  "rank": "infraorder",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Dromaeosauridae",
                                                                                      "rank": "family",
                                                                                      "children": [
                                                                                        {
                                                                                          "name": "Eudromaeosauria",
                                                                                          "rank": "unranked clade",
                                                                                          "children": [
                                                                                            {
                                                                                              "name": "Atrociraptor",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Saurornitholestinae",
                                                                                                  "rank": "subfamily"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "atrociraptor"
                                                                                            },
                                                                                            {
                                                                                              "name": "Deinonychus",
                                                                                              "rank": "genus",
                                                                                              "creatureId": "deinonychus"
                                                                                            },
                                                                                            {
                                                                                              "name": "Utahraptor",
                                                                                              "rank": "genus",
                                                                                              "creatureId": "utahraptor"
                                                                                            },
                                                                                            {
                                                                                              "name": "Velociraptor",
                                                                                              "rank": "genus",
                                                                                              "via": [
                                                                                                {
                                                                                                  "name": "Velociraptorinae",
                                                                                                  "rank": "subfamily"
                                                                                                }
                                                                                              ],
                                                                                              "creatureId": "velociraptor"
                                                                                            }
                                                                                          ]
                                                                                        },
                                                                                        {
                                                                                          "name": "Microraptor",
                                                                                          "rank": "genus",
                                                                                          "via": [
                                                                                            {
                                                                                              "name": "Microraptorinae",
                                                                                              "rank": "subfamily"
                                                                                            }
                                                                                          ],
                                                                                          "creatureId": "microraptor"
                                                                                        },
                                                                                        {
                                                                                          "name": "Pyroraptor",
                                                                                          "rank": "genus",
                                                                                          "creatureId": "pyroraptor"
                                                                                        }
                                                                                      ]
                                                                                    },
                                                                                    {
                                                                                      "name": "Troodontidae",
                                                                                      "rank": "family",
                                                                                      "children": [
                                                                                        {
                                                                                          "name": "Anchiornis",
                                                                                          "rank": "genus",
                                                                                          "creatureId": "anchiornis"
                                                                                        },
                                                                                        {
                                                                                          "name": "Troodon",
                                                                                          "rank": "genus",
                                                                                          "via": [
                                                                                            {
                                                                                              "name": "Troodontinae",
                                                                                              "rank": "subfamily"
                                                                                            }
                                                                                          ],
                                                                                          "creatureId": "troodon"
                                                                                        }
                                                                                      ]
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Titanis",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Aves",
                                                                                      "rank": "class"
                                                                                    },
                                                                                    {
                                                                                      "name": "Neornithes",
                                                                                      "rank": "subclass"
                                                                                    },
                                                                                    {
                                                                                      "name": "Neognathae",
                                                                                      "rank": "unranked clade"
                                                                                    },
                                                                                    {
                                                                                      "name": "Neoaves",
                                                                                      "rank": "unranked clade"
                                                                                    },
                                                                                    {
                                                                                      "name": "Terrestrornithes",
                                                                                      "rank": "unranked clade"
                                                                                    },
                                                                                    {
                                                                                      "name": "Telmatorae",
                                                                                      "rank": "unranked clade"
                                                                                    },
                                                                                    {
                                                                                      "name": "Charadriimorphae",
                                                                                      "rank": "superorder"
                                                                                    },
                                                                                    {
                                                                                      "name": "Gruiformes",
                                                                                      "rank": "order"
                                                                                    },
                                                                                    {
                                                                                      "name": "Cariamae",
                                                                                      "rank": "suborder"
                                                                                    },
                                                                                    {
                                                                                      "name": "Phorusrhacidae",
                                                                                      "rank": "family"
                                                                                    },
                                                                                    {
                                                                                      "name": "Phorusrhacinae",
                                                                                      "rank": "subfamily"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "titanis"
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Mononykus",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Alvarezsauria",
                                                                              "rank": "infraorder"
                                                                            },
                                                                            {
                                                                              "name": "Alvarezsauroidea",
                                                                              "rank": "unranked clade"
                                                                            },
                                                                            {
                                                                              "name": "Alvarezsauridae",
                                                                              "rank": "family"
                                                                            },
                                                                            {
                                                                              "name": "Parvicursorinae",
                                                                              "rank": "subfamily"
                                                                            }
                                                                          ],
                                                                          "creatureId": "mononykus"
                                                                        },
                                                                        {
                                                                          "name": "Sinosauropteryx",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Sinosauropterygidae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "sinosauropteryx"
                                                                        },
                                                                        {
                                                                          "name": "Therizinosaurus",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Maniraptoriformes",
                                                                              "rank": "unranked clade"
                                                                            },
                                                                            {
                                                                              "name": "Therizinosauria",
                                                                              "rank": "unranked clade"
                                                                            },
                                                                            {
                                                                              "name": "Therizinosauroidea",
                                                                              "rank": "superfamily"
                                                                            },
                                                                            {
                                                                              "name": "Therizinosauridae",
                                                                              "rank": "family"
                                                                            }
                                                                          ],
                                                                          "creatureId": "therizinosaurus"
                                                                        },
                                                                        {
                                                                          "name": "Tyrannosauroidea",
                                                                          "rank": "superfamily",
                                                                          "children": [
                                                                            {
                                                                              "name": "Moros intrepidus",
                                                                              "rank": "species",
                                                                              "via": [
                                                                                {
                                                                                  "name": "Moros",
                                                                                  "rank": "genus"
                                                                                }
                                                                              ],
                                                                              "creatureId": "moros-intrepidus"
                                                                            },
                                                                            {
                                                                              "name": "Proceratosauridae",
                                                                              "rank": "family",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Guanlong",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "guanlong"
                                                                                },
                                                                                {
                                                                                  "name": "Proceratosaurus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "proceratosaurus"
                                                                                },
                                                                                {
                                                                                  "name": "Yutyrannus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "yutyrannus"
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Tyrannosauridae",
                                                                              "rank": "family",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Albertosaurinae",
                                                                                  "rank": "subfamily",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Albertosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "albertosaurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Gorgosaurus",
                                                                                      "rank": "genus",
                                                                                      "creatureId": "gorgosaurus"
                                                                                    }
                                                                                  ]
                                                                                },
                                                                                {
                                                                                  "name": "Tyrannosaurinae",
                                                                                  "rank": "subfamily",
                                                                                  "children": [
                                                                                    {
                                                                                      "name": "Alioramus",
                                                                                      "rank": "genus",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Alioramini",
                                                                                          "rank": "tribe"
                                                                                        }
                                                                                      ],
                                                                                      "creatureId": "alioramus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Daspletosaurus",
                                                                                      "rank": "genus",
                                                                                      "via": [
                                                                                        {
                                                                                          "name": "Daspletosaurini",
                                                                                          "rank": "unranked clade"
                                                                                        }
                                                                                      ],
                                                                                      "creatureId": "daspletosaurus"
                                                                                    },
                                                                                    {
                                                                                      "name": "Tyrannosaurini",
                                                                                      "rank": "tribe",
                                                                                      "children": [
                                                                                        {
                                                                                          "name": "Tarbosaurus",
                                                                                          "rank": "genus",
                                                                                          "creatureId": "tarbosaurus"
                                                                                        },
                                                                                        {
                                                                                          "name": "Tyrannosaurus",
                                                                                          "rank": "genus",
                                                                                          "creatureId": "tyrannosaurus"
                                                                                        }
                                                                                      ]
                                                                                    }
                                                                                  ]
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        }
                                                                      ]
                                                                    },
                                                                    {
                                                                      "name": "Cryolophosaurus",
                                                                      "rank": "genus",
                                                                      "creatureId": "cryolophosaurus"
                                                                    },
                                                                    {
                                                                      "name": "Megalosauroidea",
                                                                      "rank": "superfamily",
                                                                      "children": [
                                                                        {
                                                                          "name": "Megalosauridae",
                                                                          "rank": "family",
                                                                          "children": [
                                                                            {
                                                                              "name": "Eustreptospondylinae",
                                                                              "rank": "subfamily",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Afrovenator",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "afrovenator"
                                                                                },
                                                                                {
                                                                                  "name": "Eustreptospondylus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "eustreptospondylus"
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Megalosaurinae",
                                                                              "rank": "subfamily",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Megalosaurus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "megalosaurus"
                                                                                },
                                                                                {
                                                                                  "name": "Torvosaurus",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "torvosaurus"
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        },
                                                                        {
                                                                          "name": "Spinosauridae",
                                                                          "rank": "family",
                                                                          "children": [
                                                                            {
                                                                              "name": "Baryonychinae",
                                                                              "rank": "subfamily",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Baryonyx",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "baryonyx"
                                                                                },
                                                                                {
                                                                                  "name": "Suchomimus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Ceratosuchopsini",
                                                                                      "rank": "unranked clade"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "suchomimus"
                                                                                }
                                                                              ]
                                                                            },
                                                                            {
                                                                              "name": "Spinosaurinae",
                                                                              "rank": "subfamily",
                                                                              "children": [
                                                                                {
                                                                                  "name": "Ichthyovenator",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "ichthyovenator"
                                                                                },
                                                                                {
                                                                                  "name": "Irritator",
                                                                                  "rank": "genus",
                                                                                  "creatureId": "irritator"
                                                                                },
                                                                                {
                                                                                  "name": "Spinosaurus",
                                                                                  "rank": "genus",
                                                                                  "via": [
                                                                                    {
                                                                                      "name": "Spinosaurini",
                                                                                      "rank": "unranked clade"
                                                                                    }
                                                                                  ],
                                                                                  "creatureId": "spinosaurus"
                                                                                }
                                                                              ]
                                                                            }
                                                                          ]
                                                                        }
                                                                      ]
                                                                    }
                                                                  ]
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Coelophysis",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Coelophysoidea",
                                                                  "rank": "superfamily"
                                                                },
                                                                {
                                                                  "name": "Coelophysidae",
                                                                  "rank": "family"
                                                                },
                                                                {
                                                                  "name": "Coelophysinae",
                                                                  "rank": "subfamily"
                                                                }
                                                              ],
                                                              "creatureId": "coelophysis"
                                                            },
                                                            {
                                                              "name": "Dilophosaurus",
                                                              "rank": "genus",
                                                              "creatureId": "dilophosaurus"
                                                            }
                                                          ]
                                                        },
                                                        {
                                                          "name": "Ornithomimosauria",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Deinocheirus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Deinocheiridae",
                                                                  "rank": "family"
                                                                }
                                                              ],
                                                              "creatureId": "deinocheirus"
                                                            },
                                                            {
                                                              "name": "Ornithomimidae",
                                                              "rank": "family",
                                                              "children": [
                                                                {
                                                                  "name": "Gallimimus",
                                                                  "rank": "genus",
                                                                  "creatureId": "gallimimus"
                                                                },
                                                                {
                                                                  "name": "Ornithomimus",
                                                                  "rank": "genus",
                                                                  "creatureId": "ornithomimus"
                                                                },
                                                                {
                                                                  "name": "Struthiomimus",
                                                                  "rank": "genus",
                                                                  "creatureId": "struthiomimus"
                                                                }
                                                              ]
                                                            }
                                                          ]
                                                        }
                                                      ]
                                                    }
                                                  ]
                                                },
                                                {
                                                  "name": "Pterosauria",
                                                  "rank": "order",
                                                  "via": [
                                                    {
                                                      "name": "Pterosauromorpha",
                                                      "rank": "unranked clade"
                                                    }
                                                  ],
                                                  "children": [
                                                    {
                                                      "name": "Eudimorphodon",
                                                      "rank": "genus",
                                                      "via": [
                                                        {
                                                          "name": "Campylognathoididae",
                                                          "rank": "family"
                                                        }
                                                      ],
                                                      "creatureId": "eudimorphodon"
                                                    },
                                                    {
                                                      "name": "Macronychoptera",
                                                      "rank": "unranked clade",
                                                      "children": [
                                                        {
                                                          "name": "Dimorphodon",
                                                          "rank": "genus",
                                                          "via": [
                                                            {
                                                              "name": "Dimorphodontidae",
                                                              "rank": "family"
                                                            }
                                                          ],
                                                          "creatureId": "dimorphodon"
                                                        },
                                                        {
                                                          "name": "Novialoidea",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Monofenestrata",
                                                              "rank": "unranked clade",
                                                              "via": [
                                                                {
                                                                  "name": "Lonchognatha",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Darwinopterus",
                                                                  "rank": "genus",
                                                                  "creatureId": "darwinopterus"
                                                                },
                                                                {
                                                                  "name": "Pterodactylus",
                                                                  "rank": "genus",
                                                                  "creatureId": "pterodactylus"
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Rhamphorhynchinae",
                                                              "rank": "subfamily",
                                                              "via": [
                                                                {
                                                                  "name": "Breviquartossa",
                                                                  "rank": "unranked clade"
                                                                },
                                                                {
                                                                  "name": "Rhamphorhynchidae",
                                                                  "rank": "family"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Dorygnathus",
                                                                  "rank": "genus",
                                                                  "creatureId": "dorygnathus"
                                                                },
                                                                {
                                                                  "name": "Rhamphorhynchus",
                                                                  "rank": "genus",
                                                                  "creatureId": "rhamphorhynchus"
                                                                }
                                                              ]
                                                            }
                                                          ]
                                                        }
                                                      ]
                                                    },
                                                    {
                                                      "name": "Pterodactyloidea",
                                                      "rank": "suborder",
                                                      "children": [
                                                        {
                                                          "name": "Azhdarchoidea",
                                                          "rank": "superfamily",
                                                          "children": [
                                                            {
                                                              "name": "Dsungaripterus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Dsungaripteridae",
                                                                  "rank": "family"
                                                                }
                                                              ],
                                                              "creatureId": "dsungaripterus"
                                                            },
                                                            {
                                                              "name": "Quetzalcoatlus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Azhdarchidae",
                                                                  "rank": "family"
                                                                },
                                                                {
                                                                  "name": "Quetzalcoatlinae",
                                                                  "rank": "subfamily"
                                                                }
                                                              ],
                                                              "creatureId": "quetzalcoatlus"
                                                            },
                                                            {
                                                              "name": "Tapejaroidea",
                                                              "rank": "superfamily",
                                                              "via": [
                                                                {
                                                                  "name": "Neoazhdarchia",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Tapejara",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Tapejaridae",
                                                                      "rank": "family"
                                                                    }
                                                                  ],
                                                                  "creatureId": "tapejara"
                                                                },
                                                                {
                                                                  "name": "Tupuxuara",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Thalassodromidae",
                                                                      "rank": "family"
                                                                    }
                                                                  ],
                                                                  "creatureId": "tupuxuara"
                                                                }
                                                              ]
                                                            }
                                                          ]
                                                        },
                                                        {
                                                          "name": "Nyctosaurus",
                                                          "rank": "genus",
                                                          "creatureId": "nyctosaurus"
                                                        },
                                                        {
                                                          "name": "Pteranodontia",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Ornithocheiroidea",
                                                              "rank": "superfamily",
                                                              "children": [
                                                                {
                                                                  "name": "Anhanguera",
                                                                  "rank": "genus",
                                                                  "creatureId": "anhanguera"
                                                                },
                                                                {
                                                                  "name": "Istiodactylus",
                                                                  "rank": "genus",
                                                                  "creatureId": "istiodactylus"
                                                                },
                                                                {
                                                                  "name": "Tropeognathus",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Anhangueridae",
                                                                      "rank": "family"
                                                                    },
                                                                    {
                                                                      "name": "Tropeognathinae",
                                                                      "rank": "subfamily"
                                                                    }
                                                                  ],
                                                                  "creatureId": "tropeognathus"
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Pteranodon",
                                                              "rank": "genus",
                                                              "creatureId": "pteranodon"
                                                            }
                                                          ]
                                                        },
                                                        {
                                                          "name": "Pterodaustro",
                                                          "rank": "genus",
                                                          "via": [
                                                            {
                                                              "name": "Lophocratia",
                                                              "rank": "unranked clade"
                                                            }
                                                          ],
                                                          "creatureId": "pterodaustro"
                                                        }
                                                      ]
                                                    }
                                                  ]
                                                }
                                              ]
                                            },
                                            {
                                              "name": "Pseudosuchia",
                                              "rank": "unranked clade",
                                              "children": [
                                                {
                                                  "name": "Rutiodon",
                                                  "rank": "genus",
                                                  "via": [
                                                    {
                                                      "name": "Phytosauria",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Parasuchidae",
                                                      "rank": "family"
                                                    },
                                                    {
                                                      "name": "Mystriosuchinae",
                                                      "rank": "subfamily"
                                                    }
                                                  ],
                                                  "creatureId": "rutiodon"
                                                },
                                                {
                                                  "name": "Suchia",
                                                  "rank": "unranked clade",
                                                  "children": [
                                                    {
                                                      "name": "Desmatosuchus",
                                                      "rank": "genus",
                                                      "via": [
                                                        {
                                                          "name": "Aetosauria",
                                                          "rank": "unranked clade"
                                                        },
                                                        {
                                                          "name": "Stagonolepididae",
                                                          "rank": "unranked clade"
                                                        },
                                                        {
                                                          "name": "Desmatosuchia",
                                                          "rank": "suborder"
                                                        },
                                                        {
                                                          "name": "Desmatosuchinae",
                                                          "rank": "subfamily"
                                                        },
                                                        {
                                                          "name": "Desmatosuchini",
                                                          "rank": "unranked clade"
                                                        }
                                                      ],
                                                      "creatureId": "desmatosuchus"
                                                    },
                                                    {
                                                      "name": "Loricata",
                                                      "rank": "unranked clade",
                                                      "via": [
                                                        {
                                                          "name": "Paracrocodylomorpha",
                                                          "rank": "unranked clade"
                                                        }
                                                      ],
                                                      "children": [
                                                        {
                                                          "name": "Mesoeucrocodylia",
                                                          "rank": "unranked clade",
                                                          "via": [
                                                            {
                                                              "name": "Crocodylomorpha",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Solidocrania",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Crocodyliformes",
                                                              "rank": "suborder"
                                                            }
                                                          ],
                                                          "children": [
                                                            {
                                                              "name": "Neosuchia",
                                                              "rank": "unranked clade",
                                                              "children": [
                                                                {
                                                                  "name": "Deinosuchus",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Eusuchia",
                                                                      "rank": "suborder"
                                                                    },
                                                                    {
                                                                      "name": "Crocodylia",
                                                                      "rank": "unranked clade"
                                                                    },
                                                                    {
                                                                      "name": "Alligatoroidea",
                                                                      "rank": "unranked clade"
                                                                    }
                                                                  ],
                                                                  "creatureId": "deinosuchus"
                                                                },
                                                                {
                                                                  "name": "Sarcosuchus",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Coelognathosuchia",
                                                                      "rank": "unranked clade"
                                                                    },
                                                                    {
                                                                      "name": "Tethysuchia",
                                                                      "rank": "unranked clade"
                                                                    },
                                                                    {
                                                                      "name": "Pholidosauridae",
                                                                      "rank": "unranked clade"
                                                                    }
                                                                  ],
                                                                  "creatureId": "sarcosuchus"
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Simosuchus",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Notosuchia",
                                                                  "rank": "infraorder"
                                                                },
                                                                {
                                                                  "name": "Eunotosuchia",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "creatureId": "simosuchus"
                                                            }
                                                          ]
                                                        },
                                                        {
                                                          "name": "Postosuchus",
                                                          "rank": "genus",
                                                          "via": [
                                                            {
                                                              "name": "Rauisuchidae",
                                                              "rank": "unranked clade"
                                                            }
                                                          ],
                                                          "creatureId": "postosuchus"
                                                        },
                                                        {
                                                          "name": "Saurosuchus",
                                                          "rank": "genus",
                                                          "creatureId": "saurosuchus"
                                                        }
                                                      ]
                                                    }
                                                  ]
                                                }
                                              ]
                                            }
                                          ]
                                        },
                                        {
                                          "name": "Proterosuchus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Proterosuchidae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "proterosuchus"
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Tanystropheus",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Tanystropheidae",
                                          "rank": "family"
                                        }
                                      ],
                                      "creatureId": "tanystropheus"
                                    }
                                  ]
                                },
                                {
                                  "name": "Coelurosauravus",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Eosuchia",
                                      "rank": "unranked clade"
                                    },
                                    {
                                      "name": "Avicephala",
                                      "rank": "unranked clade"
                                    }
                                  ],
                                  "creatureId": "coelurosauravus"
                                },
                                {
                                  "name": "Ichthyosauria",
                                  "rank": "unranked clade",
                                  "via": [
                                    {
                                      "name": "Ichthyosauromorpha",
                                      "rank": "unranked clade"
                                    },
                                    {
                                      "name": "Ichthyosauriformes",
                                      "rank": "unranked clade"
                                    },
                                    {
                                      "name": "Ichthyopterygia",
                                      "rank": "unranked clade"
                                    },
                                    {
                                      "name": "Eoichthyosauria",
                                      "rank": "unranked clade"
                                    }
                                  ],
                                  "children": [
                                    {
                                      "name": "Hueneosauria",
                                      "rank": "unranked clade",
                                      "children": [
                                        {
                                          "name": "Cymbospondylus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Longipinnati",
                                              "rank": "suborder"
                                            },
                                            {
                                              "name": "Cymbospondylidae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "cymbospondylus"
                                        },
                                        {
                                          "name": "Shonisaurus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Merriamosauria",
                                              "rank": "unranked clade"
                                            },
                                            {
                                              "name": "Shastasauridae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "shonisaurus"
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Neoichthyosauria",
                                      "rank": "unranked clade",
                                      "via": [
                                        {
                                          "name": "Parvipelvia",
                                          "rank": "unranked clade"
                                        }
                                      ],
                                      "children": [
                                        {
                                          "name": "Temnodontosaurus",
                                          "rank": "genus",
                                          "creatureId": "temnodontosaurus"
                                        },
                                        {
                                          "name": "Thunnosauria",
                                          "rank": "unranked clade",
                                          "children": [
                                            {
                                              "name": "Ichthyosaurus",
                                              "rank": "genus",
                                              "via": [
                                                {
                                                  "name": "Ichthyosauridae",
                                                  "rank": "family"
                                                }
                                              ],
                                              "creatureId": "ichthyosaurus"
                                            },
                                            {
                                              "name": "Stenopterygius",
                                              "rank": "genus",
                                              "creatureId": "stenopterygius"
                                            }
                                          ]
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Ophthalmosaurus",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Baracromia",
                                          "rank": "unranked clade"
                                        },
                                        {
                                          "name": "Ophthalmosauridae",
                                          "rank": "family"
                                        },
                                        {
                                          "name": "Ophthalmosaurinae",
                                          "rank": "subfamily"
                                        }
                                      ],
                                      "creatureId": "ophthalmosaurus"
                                    }
                                  ]
                                },
                                {
                                  "name": "Sauropterygia",
                                  "rank": "suborder",
                                  "children": [
                                    {
                                      "name": "Nothosaurus",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Eosauropterygia",
                                          "rank": "order"
                                        },
                                        {
                                          "name": "Nothosauridae",
                                          "rank": "family"
                                        }
                                      ],
                                      "creatureId": "nothosaurus"
                                    },
                                    {
                                      "name": "Plesiosauria",
                                      "rank": "order",
                                      "children": [
                                        {
                                          "name": "Plesiosauroidea",
                                          "rank": "superfamily",
                                          "children": [
                                            {
                                              "name": "Cryptoclidus",
                                              "rank": "genus",
                                              "via": [
                                                {
                                                  "name": "Cryptoclididae",
                                                  "rank": "family"
                                                }
                                              ],
                                              "creatureId": "cryptoclidus"
                                            },
                                            {
                                              "name": "Dolichorhynchops",
                                              "rank": "genus",
                                              "via": [
                                                {
                                                  "name": "Polycotylidae",
                                                  "rank": "family"
                                                },
                                                {
                                                  "name": "Polycotylinae",
                                                  "rank": "subfamily"
                                                },
                                                {
                                                  "name": "Dolichorhynchia",
                                                  "rank": "unranked clade"
                                                }
                                              ],
                                              "creatureId": "dolichorhynchops"
                                            },
                                            {
                                              "name": "Euelasmosaurida",
                                              "rank": "unranked clade",
                                              "via": [
                                                {
                                                  "name": "Elasmosauridae",
                                                  "rank": "family"
                                                }
                                              ],
                                              "children": [
                                                {
                                                  "name": "Elasmosaurinae",
                                                  "rank": "unranked clade",
                                                  "children": [
                                                    {
                                                      "name": "Elasmosaurus",
                                                      "rank": "genus",
                                                      "creatureId": "elasmosaurus"
                                                    },
                                                    {
                                                      "name": "Styxosaurus",
                                                      "rank": "genus",
                                                      "creatureId": "styxosaurus"
                                                    }
                                                  ]
                                                },
                                                {
                                                  "name": "Thalassomedon",
                                                  "rank": "genus",
                                                  "creatureId": "thalassomedon"
                                                }
                                              ]
                                            },
                                            {
                                              "name": "Plesiosaurus",
                                              "rank": "genus",
                                              "creatureId": "plesiosaurus"
                                            }
                                          ]
                                        },
                                        {
                                          "name": "Rhomaleosaurus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Rhomaleosauridae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "rhomaleosaurus"
                                        },
                                        {
                                          "name": "Thalassophonea",
                                          "rank": "unranked clade",
                                          "via": [
                                            {
                                              "name": "Pliosauroidea",
                                              "rank": "superfamily"
                                            },
                                            {
                                              "name": "Pliosauridae",
                                              "rank": "family"
                                            }
                                          ],
                                          "children": [
                                            {
                                              "name": "Kronosaurus",
                                              "rank": "genus",
                                              "via": [
                                                {
                                                  "name": "Brachaucheninae",
                                                  "rank": "subfamily"
                                                }
                                              ],
                                              "creatureId": "kronosaurus"
                                            },
                                            {
                                              "name": "Liopleurodon",
                                              "rank": "genus",
                                              "creatureId": "liopleurodon"
                                            },
                                            {
                                              "name": "Pliosaurus",
                                              "rank": "genus",
                                              "creatureId": "pliosaurus"
                                            }
                                          ]
                                        }
                                      ]
                                    }
                                  ]
                                }
                              ]
                            }
                          ]
                        },
                        {
                          "name": "Pareiasauria",
                          "rank": "unranked clade",
                          "via": [
                            {
                              "name": "Parareptilia",
                              "rank": "subclass"
                            },
                            {
                              "name": "Procolophonomorpha",
                              "rank": "unranked clade"
                            },
                            {
                              "name": "Procolophonia",
                              "rank": "unranked clade"
                            },
                            {
                              "name": "Hallucicrania",
                              "rank": "unranked clade"
                            },
                            {
                              "name": "Pareiasauroidea",
                              "rank": "superfamily"
                            }
                          ],
                          "children": [
                            {
                              "name": "Bradysaurus",
                              "rank": "genus",
                              "creatureId": "bradysaurus"
                            },
                            {
                              "name": "Elginia",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Elginiidae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "elginia"
                            },
                            {
                              "name": "Pareiasaurus",
                              "rank": "genus",
                              "creatureId": "pareiasaurus"
                            },
                            {
                              "name": "Scutosaurus",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Pareiasauridae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "scutosaurus"
                            }
                          ]
                        },
                        {
                          "name": "Squamata",
                          "rank": "unranked clade",
                          "children": [
                            {
                              "name": "Mosasauridae",
                              "rank": "family",
                              "children": [
                                {
                                  "name": "Mosasaurinae",
                                  "rank": "subfamily",
                                  "children": [
                                    {
                                      "name": "Globidens",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Globidensini",
                                          "rank": "tribe"
                                        }
                                      ],
                                      "creatureId": "globidens"
                                    },
                                    {
                                      "name": "Mosasaurus",
                                      "rank": "genus",
                                      "creatureId": "mosasaurus"
                                    }
                                  ]
                                },
                                {
                                  "name": "Platecarpus",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Plioplatecarpinae",
                                      "rank": "subfamily"
                                    },
                                    {
                                      "name": "Plioplatecarpini",
                                      "rank": "unranked clade"
                                    }
                                  ],
                                  "creatureId": "platecarpus"
                                },
                                {
                                  "name": "Tylosaurus",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Tylosaurinae",
                                      "rank": "subfamily"
                                    }
                                  ],
                                  "creatureId": "tylosaurus"
                                }
                              ]
                            },
                            {
                              "name": "Titanoboa",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Ophidia",
                                  "rank": "suborder"
                                },
                                {
                                  "name": "Serpentes",
                                  "rank": "unranked clade"
                                },
                                {
                                  "name": "Alethinophidia",
                                  "rank": "infraorder"
                                },
                                {
                                  "name": "Macrostomata",
                                  "rank": "unranked clade"
                                },
                                {
                                  "name": "Booidea",
                                  "rank": "superfamily"
                                },
                                {
                                  "name": "Boidae",
                                  "rank": "family"
                                },
                                {
                                  "name": "Boinae",
                                  "rank": "subfamily"
                                }
                              ],
                              "creatureId": "titanoboa"
                            }
                          ]
                        },
                        {
                          "name": "Younginoidea",
                          "rank": "superfamily",
                          "via": [
                            {
                              "name": "Neodiapsida",
                              "rank": "unranked clade"
                            },
                            {
                              "name": "Younginiformes",
                              "rank": "unranked clade"
                            }
                          ],
                          "children": [
                            {
                              "name": "Hovasaurus",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Tangasauridae",
                                  "rank": "family"
                                },
                                {
                                  "name": "Tangasaurinae",
                                  "rank": "subfamily"
                                }
                              ],
                              "creatureId": "hovasaurus"
                            },
                            {
                              "name": "Youngina",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Younginidae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "youngina"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "name": "Synapsida",
                      "rank": "subclass",
                      "children": [
                        {
                          "name": "Caseasauria",
                          "rank": "unranked clade",
                          "children": [
                            {
                              "name": "Caseidae",
                              "rank": "family",
                              "children": [
                                {
                                  "name": "Casea",
                                  "rank": "genus",
                                  "creatureId": "casea"
                                },
                                {
                                  "name": "Cotylorhynchus",
                                  "rank": "genus",
                                  "creatureId": "cotylorhynchus"
                                }
                              ]
                            },
                            {
                              "name": "Eothyris",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Eothyrididae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "eothyris"
                            }
                          ]
                        },
                        {
                          "name": "Eupelycosauria",
                          "rank": "suborder",
                          "children": [
                            {
                              "name": "Edaphosaurus",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Edaphosauridae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "edaphosaurus"
                            },
                            {
                              "name": "Ophiacodon",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Ophiacodontidae",
                                  "rank": "family"
                                }
                              ],
                              "creatureId": "ophiacodon"
                            },
                            {
                              "name": "Sphenacodontidae",
                              "rank": "family",
                              "via": [
                                {
                                  "name": "Sphenacomorpha",
                                  "rank": "unranked clade"
                                },
                                {
                                  "name": "Sphenacodontia",
                                  "rank": "suborder"
                                },
                                {
                                  "name": "Sphenacodontoidea",
                                  "rank": "unranked clade"
                                }
                              ],
                              "children": [
                                {
                                  "name": "Secodontosaurus",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Secodontosaurinae",
                                      "rank": "subfamily"
                                    }
                                  ],
                                  "creatureId": "secodontosaurus"
                                },
                                {
                                  "name": "Sphenacodontinae",
                                  "rank": "subfamily",
                                  "children": [
                                    {
                                      "name": "Dimetrodon",
                                      "rank": "genus",
                                      "creatureId": "dimetrodon"
                                    },
                                    {
                                      "name": "Sphenacodon",
                                      "rank": "genus",
                                      "creatureId": "sphenacodon"
                                    }
                                  ]
                                }
                              ]
                            },
                            {
                              "name": "Varanops",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Varanopidae",
                                  "rank": "family"
                                },
                                {
                                  "name": "Neovaranopsia",
                                  "rank": "unranked clade"
                                },
                                {
                                  "name": "Varanodontinae",
                                  "rank": "subfamily"
                                }
                              ],
                              "creatureId": "varanops"
                            }
                          ]
                        },
                        {
                          "name": "Therapsida",
                          "rank": "unranked clade",
                          "children": [
                            {
                              "name": "Anomodontia",
                              "rank": "order",
                              "children": [
                                {
                                  "name": "Dicynodontia",
                                  "rank": "order",
                                  "children": [
                                    {
                                      "name": "Dicynodontoidea",
                                      "rank": "unranked clade",
                                      "children": [
                                        {
                                          "name": "Dicynodon",
                                          "rank": "genus",
                                          "creatureId": "dicynodon"
                                        },
                                        {
                                          "name": "Lystrosaurus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Lystrosauridae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "lystrosaurus"
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Diictodon",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Pylaecephalidae",
                                          "rank": "unranked clade"
                                        }
                                      ],
                                      "creatureId": "diictodon"
                                    },
                                    {
                                      "name": "Endothiodon",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Endothiodontia",
                                          "rank": "unranked clade"
                                        }
                                      ],
                                      "creatureId": "endothiodon"
                                    }
                                  ]
                                },
                                {
                                  "name": "Suminia",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Venyukovioidea",
                                      "rank": "infraorder"
                                    }
                                  ],
                                  "creatureId": "suminia"
                                }
                              ]
                            },
                            {
                              "name": "Cynodontia",
                              "rank": "infraorder",
                              "children": [
                                {
                                  "name": "Dvinia prima",
                                  "rank": "species",
                                  "via": [
                                    {
                                      "name": "Dviniidae",
                                      "rank": "family"
                                    },
                                    {
                                      "name": "Dvinia",
                                      "rank": "genus"
                                    }
                                  ],
                                  "creatureId": "dvinia"
                                },
                                {
                                  "name": "Epicynodontia",
                                  "rank": "unranked clade",
                                  "children": [
                                    {
                                      "name": "Cynognathus",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Cynognathia",
                                          "rank": "infraorder"
                                        }
                                      ],
                                      "creatureId": "cynognathus"
                                    },
                                    {
                                      "name": "Thrinaxodon",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Procynosuchia",
                                          "rank": "infraorder"
                                        },
                                        {
                                          "name": "Galesauria",
                                          "rank": "unranked clade"
                                        }
                                      ],
                                      "creatureId": "thrinaxodon"
                                    }
                                  ]
                                },
                                {
                                  "name": "Mammaliaformes",
                                  "rank": "unranked clade",
                                  "via": [
                                    {
                                      "name": "Mammaliamorpha",
                                      "rank": "unranked clade"
                                    }
                                  ],
                                  "children": [
                                    {
                                      "name": "Mammalia",
                                      "rank": "class",
                                      "children": [
                                        {
                                          "name": "Eutheria",
                                          "rank": "unranked clade",
                                          "via": [
                                            {
                                              "name": "Cladotheria",
                                              "rank": "unranked clade"
                                            },
                                            {
                                              "name": "Zatheria",
                                              "rank": "unranked clade"
                                            },
                                            {
                                              "name": "Tribosphenida",
                                              "rank": "subclass"
                                            },
                                            {
                                              "name": "Theria",
                                              "rank": "subclass"
                                            }
                                          ],
                                          "children": [
                                            {
                                              "name": "Coryphodon",
                                              "rank": "genus",
                                              "via": [
                                                {
                                                  "name": "Cimolesta",
                                                  "rank": "unranked clade"
                                                },
                                                {
                                                  "name": "Pantodonta",
                                                  "rank": "suborder"
                                                },
                                                {
                                                  "name": "Coryphodontidae",
                                                  "rank": "family"
                                                }
                                              ],
                                              "creatureId": "coryphodon"
                                            },
                                            {
                                              "name": "Placentalia",
                                              "rank": "unranked clade",
                                              "children": [
                                                {
                                                  "name": "Boreoeutheria",
                                                  "rank": "unranked clade",
                                                  "children": [
                                                    {
                                                      "name": "Euarchontoglires",
                                                      "rank": "unranked clade",
                                                      "children": [
                                                        {
                                                          "name": "Castoroides",
                                                          "rank": "genus",
                                                          "via": [
                                                            {
                                                              "name": "Gliriformes",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Glires",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Simplicidentata",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Rodentia",
                                                              "rank": "order"
                                                            },
                                                            {
                                                              "name": "Supramyomorpha",
                                                              "rank": "suborder"
                                                            },
                                                            {
                                                              "name": "Castorimorphi",
                                                              "rank": "infraorder"
                                                            },
                                                            {
                                                              "name": "Castoridae",
                                                              "rank": "family"
                                                            },
                                                            {
                                                              "name": "Castoroidinae",
                                                              "rank": "subfamily"
                                                            },
                                                            {
                                                              "name": "Castoroidini",
                                                              "rank": "tribe"
                                                            }
                                                          ],
                                                          "creatureId": "castoroides"
                                                        },
                                                        {
                                                          "name": "Hominini",
                                                          "rank": "tribe",
                                                          "via": [
                                                            {
                                                              "name": "Euarchonta",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Primates",
                                                              "rank": "order"
                                                            },
                                                            {
                                                              "name": "Haplorhini",
                                                              "rank": "infraorder"
                                                            },
                                                            {
                                                              "name": "Anthropoidea",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Catarrhini",
                                                              "rank": "infraorder"
                                                            },
                                                            {
                                                              "name": "Hominoidea",
                                                              "rank": "superfamily"
                                                            },
                                                            {
                                                              "name": "Hominidae",
                                                              "rank": "family"
                                                            },
                                                            {
                                                              "name": "Homininae",
                                                              "rank": "subfamily"
                                                            }
                                                          ],
                                                          "children": [
                                                            {
                                                              "name": "Australopithecus",
                                                              "rank": "genus",
                                                              "creatureId": "australopithecus"
                                                            },
                                                            {
                                                              "name": "Homo",
                                                              "rank": "genus",
                                                              "children": [
                                                                {
                                                                  "name": "Homo antecessor",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-antecessor"
                                                                },
                                                                {
                                                                  "name": "Homo erectus",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-erectus"
                                                                },
                                                                {
                                                                  "name": "Homo floresiensis",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-floresiensis"
                                                                },
                                                                {
                                                                  "name": "Homo habilis",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-habilis"
                                                                },
                                                                {
                                                                  "name": "Homo heidelbergensis",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-heidelbergensis"
                                                                },
                                                                {
                                                                  "name": "Homo neanderthalensis",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-neanderthalensis"
                                                                },
                                                                {
                                                                  "name": "Homo rudolfensis",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-rudolfensis"
                                                                },
                                                                {
                                                                  "name": "Homo sapiens",
                                                                  "rank": "species",
                                                                  "creatureId": "homo-sapiens"
                                                                }
                                                              ]
                                                            }
                                                          ]
                                                        }
                                                      ]
                                                    },
                                                    {
                                                      "name": "Scrotifera",
                                                      "rank": "unranked clade",
                                                      "via": [
                                                        {
                                                          "name": "Laurasiatheria",
                                                          "rank": "unranked clade"
                                                        }
                                                      ],
                                                      "children": [
                                                        {
                                                          "name": "Andrewsarchus",
                                                          "rank": "genus",
                                                          "via": [
                                                            {
                                                              "name": "Acreodi",
                                                              "rank": "order"
                                                            }
                                                          ],
                                                          "creatureId": "andrewsarchus"
                                                        },
                                                        {
                                                          "name": "Euungulata",
                                                          "rank": "unranked clade",
                                                          "children": [
                                                            {
                                                              "name": "Artiodactyla",
                                                              "rank": "unranked clade",
                                                              "via": [
                                                                {
                                                                  "name": "Artiodactylamorpha",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Basilosaurus",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Whippomorpha",
                                                                      "rank": "unranked clade"
                                                                    },
                                                                    {
                                                                      "name": "Cetacea",
                                                                      "rank": "order"
                                                                    },
                                                                    {
                                                                      "name": "Pelagiceti",
                                                                      "rank": "unranked clade"
                                                                    },
                                                                    {
                                                                      "name": "Basilosauridae",
                                                                      "rank": "family"
                                                                    }
                                                                  ],
                                                                  "creatureId": "basilosaurus"
                                                                },
                                                                {
                                                                  "name": "Entelodontidae",
                                                                  "rank": "family",
                                                                  "via": [
                                                                    {
                                                                      "name": "Entelodontoidea",
                                                                      "rank": "superfamily"
                                                                    }
                                                                  ],
                                                                  "children": [
                                                                    {
                                                                      "name": "Archaeotherium",
                                                                      "rank": "genus",
                                                                      "creatureId": "archaeotherium"
                                                                    },
                                                                    {
                                                                      "name": "Daeodon",
                                                                      "rank": "genus",
                                                                      "creatureId": "daeodon"
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Tylopoda",
                                                                  "rank": "suborder",
                                                                  "children": [
                                                                    {
                                                                      "name": "Aepycamelus",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Camelidae",
                                                                          "rank": "family"
                                                                        },
                                                                        {
                                                                          "name": "Camelinae",
                                                                          "rank": "subfamily"
                                                                        },
                                                                        {
                                                                          "name": "Lamini",
                                                                          "rank": "tribe"
                                                                        }
                                                                      ],
                                                                      "creatureId": "aepycamelus"
                                                                    },
                                                                    {
                                                                      "name": "Merycoidodon",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Merycoidodontidae",
                                                                          "rank": "family"
                                                                        },
                                                                        {
                                                                          "name": "Merycoidodontinae",
                                                                          "rank": "subfamily"
                                                                        }
                                                                      ],
                                                                      "creatureId": "merycoidodon"
                                                                    }
                                                                  ]
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Perissodactyla",
                                                              "rank": "order",
                                                              "via": [
                                                                {
                                                                  "name": "Panperissodactyla",
                                                                  "rank": "unranked clade"
                                                                },
                                                                {
                                                                  "name": "Perissodactylamorpha",
                                                                  "rank": "superorder"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Equidae",
                                                                  "rank": "family",
                                                                  "via": [
                                                                    {
                                                                      "name": "Equoidea",
                                                                      "rank": "superfamily"
                                                                    }
                                                                  ],
                                                                  "children": [
                                                                    {
                                                                      "name": "Eohippus",
                                                                      "rank": "genus",
                                                                      "creatureId": "eohippus"
                                                                    },
                                                                    {
                                                                      "name": "Mesohippus",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Anchitheriinae",
                                                                          "rank": "subfamily"
                                                                        }
                                                                      ],
                                                                      "creatureId": "mesohippus"
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Megacerops",
                                                                  "rank": "genus",
                                                                  "via": [
                                                                    {
                                                                      "name": "Brontotheriidae",
                                                                      "rank": "family"
                                                                    },
                                                                    {
                                                                      "name": "Brontotheriinae",
                                                                      "rank": "subfamily"
                                                                    },
                                                                    {
                                                                      "name": "Brontotheriini",
                                                                      "rank": "tribe"
                                                                    },
                                                                    {
                                                                      "name": "Brontotheriina",
                                                                      "rank": "subtribe"
                                                                    },
                                                                    {
                                                                      "name": "Brontotheriita",
                                                                      "rank": "unranked clade"
                                                                    }
                                                                  ],
                                                                  "creatureId": "megacerops"
                                                                },
                                                                {
                                                                  "name": "Tapiromorpha",
                                                                  "rank": "unranked clade",
                                                                  "children": [
                                                                    {
                                                                      "name": "Moropus",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Ancylopoda",
                                                                          "rank": "unranked clade"
                                                                        },
                                                                        {
                                                                          "name": "Chalicotherioidea",
                                                                          "rank": "superfamily"
                                                                        },
                                                                        {
                                                                          "name": "Chalicotheriidae",
                                                                          "rank": "family"
                                                                        }
                                                                      ],
                                                                      "creatureId": "moropus"
                                                                    },
                                                                    {
                                                                      "name": "Rhinocerotoidea",
                                                                      "rank": "superfamily",
                                                                      "via": [
                                                                        {
                                                                          "name": "Ceratomorpha",
                                                                          "rank": "unranked clade"
                                                                        }
                                                                      ],
                                                                      "children": [
                                                                        {
                                                                          "name": "Paraceratherium",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Paraceratheriidae",
                                                                              "rank": "family"
                                                                            },
                                                                            {
                                                                              "name": "Paraceratheriinae",
                                                                              "rank": "subfamily"
                                                                            }
                                                                          ],
                                                                          "creatureId": "paraceratherium"
                                                                        },
                                                                        {
                                                                          "name": "Teleoceras",
                                                                          "rank": "genus",
                                                                          "via": [
                                                                            {
                                                                              "name": "Rhinocerotidae",
                                                                              "rank": "family"
                                                                            },
                                                                            {
                                                                              "name": "Rhinocerotinae",
                                                                              "rank": "subfamily"
                                                                            },
                                                                            {
                                                                              "name": "Rhinocerotini",
                                                                              "rank": "tribe"
                                                                            },
                                                                            {
                                                                              "name": "Teleoceratina",
                                                                              "rank": "subtribe"
                                                                            }
                                                                          ],
                                                                          "creatureId": "teleoceras"
                                                                        }
                                                                      ]
                                                                    }
                                                                  ]
                                                                }
                                                              ]
                                                            }
                                                          ]
                                                        },
                                                        {
                                                          "name": "Pancarnivora",
                                                          "rank": "unranked clade",
                                                          "via": [
                                                            {
                                                              "name": "Ferae",
                                                              "rank": "unranked clade"
                                                            }
                                                          ],
                                                          "children": [
                                                            {
                                                              "name": "Carnivora",
                                                              "rank": "order",
                                                              "via": [
                                                                {
                                                                  "name": "Carnivoramorpha",
                                                                  "rank": "unranked clade"
                                                                },
                                                                {
                                                                  "name": "Carnivoraformes",
                                                                  "rank": "unranked clade"
                                                                }
                                                              ],
                                                              "children": [
                                                                {
                                                                  "name": "Aenocyon dirus",
                                                                  "rank": "species",
                                                                  "via": [
                                                                    {
                                                                      "name": "Canidae",
                                                                      "rank": "family"
                                                                    },
                                                                    {
                                                                      "name": "Caninae",
                                                                      "rank": "subfamily"
                                                                    },
                                                                    {
                                                                      "name": "Aenocyon",
                                                                      "rank": "genus"
                                                                    }
                                                                  ],
                                                                  "creatureId": "aenocyon-dirus"
                                                                },
                                                                {
                                                                  "name": "Caniformia",
                                                                  "rank": "suborder",
                                                                  "children": [
                                                                    {
                                                                      "name": "Amphicyon",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Amphicyonidae",
                                                                          "rank": "subfamily"
                                                                        },
                                                                        {
                                                                          "name": "Amphicyoninae",
                                                                          "rank": "subfamily"
                                                                        }
                                                                      ],
                                                                      "creatureId": "amphicyon"
                                                                    },
                                                                    {
                                                                      "name": "Arctodus",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Canoidea",
                                                                          "rank": "infraorder"
                                                                        },
                                                                        {
                                                                          "name": "Arctoidea",
                                                                          "rank": "superfamily"
                                                                        },
                                                                        {
                                                                          "name": "Ursida",
                                                                          "rank": "unranked clade"
                                                                        },
                                                                        {
                                                                          "name": "Ursoidea",
                                                                          "rank": "superfamily"
                                                                        },
                                                                        {
                                                                          "name": "Ursidae",
                                                                          "rank": "family"
                                                                        },
                                                                        {
                                                                          "name": "Ursinae",
                                                                          "rank": "subfamily"
                                                                        },
                                                                        {
                                                                          "name": "Arctotheriini",
                                                                          "rank": "tribe"
                                                                        }
                                                                      ],
                                                                      "creatureId": "arctodus"
                                                                    }
                                                                  ]
                                                                },
                                                                {
                                                                  "name": "Feliformia",
                                                                  "rank": "suborder",
                                                                  "children": [
                                                                    {
                                                                      "name": "Barbourofelis",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Nimravidae",
                                                                          "rank": "family"
                                                                        },
                                                                        {
                                                                          "name": "Barbourofelinae",
                                                                          "rank": "subfamily"
                                                                        }
                                                                      ],
                                                                      "creatureId": "barbourofelis"
                                                                    },
                                                                    {
                                                                      "name": "Smilodon",
                                                                      "rank": "genus",
                                                                      "via": [
                                                                        {
                                                                          "name": "Feloidea",
                                                                          "rank": "superfamily"
                                                                        },
                                                                        {
                                                                          "name": "Felidae",
                                                                          "rank": "family"
                                                                        },
                                                                        {
                                                                          "name": "Machairodontinae",
                                                                          "rank": "subfamily"
                                                                        },
                                                                        {
                                                                          "name": "Smilodontini",
                                                                          "rank": "tribe"
                                                                        }
                                                                      ],
                                                                      "creatureId": "smilodon"
                                                                    }
                                                                  ]
                                                                }
                                                              ]
                                                            },
                                                            {
                                                              "name": "Hyaenodon",
                                                              "rank": "genus",
                                                              "via": [
                                                                {
                                                                  "name": "Hyaenodonta",
                                                                  "rank": "order"
                                                                },
                                                                {
                                                                  "name": "Hyaenodontoidea",
                                                                  "rank": "superfamily"
                                                                },
                                                                {
                                                                  "name": "Hyaenodontidae",
                                                                  "rank": "family"
                                                                },
                                                                {
                                                                  "name": "Hyaenodontinae",
                                                                  "rank": "subfamily"
                                                                }
                                                              ],
                                                              "creatureId": "hyaenodon"
                                                            }
                                                          ]
                                                        }
                                                      ]
                                                    }
                                                  ]
                                                },
                                                {
                                                  "name": "Megatherium",
                                                  "rank": "genus",
                                                  "via": [
                                                    {
                                                      "name": "Americatheria",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Xenarthra",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Pilosa",
                                                      "rank": "infraorder"
                                                    },
                                                    {
                                                      "name": "Folivora",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Eufolivora",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Megatherioidea",
                                                      "rank": "superfamily"
                                                    },
                                                    {
                                                      "name": "Megatheria",
                                                      "rank": "unranked clade"
                                                    },
                                                    {
                                                      "name": "Megatheriidae",
                                                      "rank": "family"
                                                    },
                                                    {
                                                      "name": "Megatheriinae",
                                                      "rank": "subfamily"
                                                    }
                                                  ],
                                                  "creatureId": "megatherium"
                                                },
                                                {
                                                  "name": "Proboscidea",
                                                  "rank": "order",
                                                  "via": [
                                                    {
                                                      "name": "Afrotheria",
                                                      "rank": "superorder"
                                                    },
                                                    {
                                                      "name": "Tethytheria",
                                                      "rank": "unranked clade"
                                                    }
                                                  ],
                                                  "children": [
                                                    {
                                                      "name": "Elephantimorpha",
                                                      "rank": "unranked clade",
                                                      "via": [
                                                        {
                                                          "name": "Elephantiformes",
                                                          "rank": "suborder"
                                                        }
                                                      ],
                                                      "children": [
                                                        {
                                                          "name": "Mammut americanum",
                                                          "rank": "species",
                                                          "via": [
                                                            {
                                                              "name": "Mammutidae",
                                                              "rank": "family"
                                                            },
                                                            {
                                                              "name": "Mammut",
                                                              "rank": "genus"
                                                            }
                                                          ],
                                                          "creatureId": "mammut-americanum"
                                                        },
                                                        {
                                                          "name": "Mammuthus primigenius",
                                                          "rank": "species",
                                                          "via": [
                                                            {
                                                              "name": "Elephantida",
                                                              "rank": "unranked clade"
                                                            },
                                                            {
                                                              "name": "Elephantoidea",
                                                              "rank": "superfamily"
                                                            },
                                                            {
                                                              "name": "Elephantidae",
                                                              "rank": "family"
                                                            },
                                                            {
                                                              "name": "Elephantinae",
                                                              "rank": "subfamily"
                                                            },
                                                            {
                                                              "name": "Elephantini",
                                                              "rank": "tribe"
                                                            },
                                                            {
                                                              "name": "Mammuthus",
                                                              "rank": "genus"
                                                            }
                                                          ],
                                                          "creatureId": "mammuthus-primigenius"
                                                        }
                                                      ]
                                                    },
                                                    {
                                                      "name": "Gomphotherium",
                                                      "rank": "genus",
                                                      "via": [
                                                        {
                                                          "name": "Gomphotheriidae",
                                                          "rank": "family"
                                                        }
                                                      ],
                                                      "creatureId": "gomphotherium"
                                                    }
                                                  ]
                                                }
                                              ]
                                            }
                                          ]
                                        },
                                        {
                                          "name": "Repenomamus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Eutriconodonta",
                                              "rank": "order"
                                            },
                                            {
                                              "name": "Gobiconodontidae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "repenomamus"
                                        },
                                        {
                                          "name": "Uintatherium",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Uintatheriamorpha",
                                              "rank": "unranked clade"
                                            },
                                            {
                                              "name": "Dinocerata",
                                              "rank": "order"
                                            },
                                            {
                                              "name": "Uintatheriidae",
                                              "rank": "family"
                                            },
                                            {
                                              "name": "Uintatheriinae",
                                              "rank": "subfamily"
                                            }
                                          ],
                                          "creatureId": "uintatherium"
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Morganucodon",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Morganucodonta",
                                          "rank": "order"
                                        },
                                        {
                                          "name": "Morganucodontidae",
                                          "rank": "family"
                                        }
                                      ],
                                      "creatureId": "morganucodon"
                                    }
                                  ]
                                },
                                {
                                  "name": "Procynosuchus",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Procynosuchidae",
                                      "rank": "family"
                                    }
                                  ],
                                  "creatureId": "procynosuchus"
                                }
                              ]
                            },
                            {
                              "name": "Dinocephalia",
                              "rank": "suborder",
                              "via": [
                                {
                                  "name": "Eutherapsida",
                                  "rank": "unranked clade"
                                }
                              ],
                              "children": [
                                {
                                  "name": "Anteosaurinae",
                                  "rank": "subfamily",
                                  "via": [
                                    {
                                      "name": "Anteosauria",
                                      "rank": "superfamily"
                                    },
                                    {
                                      "name": "Anteosauridae",
                                      "rank": "family"
                                    }
                                  ],
                                  "children": [
                                    {
                                      "name": "Anteosaurus",
                                      "rank": "genus",
                                      "creatureId": "anteosaurus"
                                    },
                                    {
                                      "name": "Titanophoneus",
                                      "rank": "genus",
                                      "creatureId": "titanophoneus"
                                    }
                                  ]
                                },
                                {
                                  "name": "Tapinocephalia",
                                  "rank": "infraorder",
                                  "children": [
                                    {
                                      "name": "Moschops",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Tapinocephalidae",
                                          "rank": "family"
                                        },
                                        {
                                          "name": "Moschopinae",
                                          "rank": "subfamily"
                                        }
                                      ],
                                      "creatureId": "moschops"
                                    },
                                    {
                                      "name": "Ulemosaurus",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Tapinocephaloidea",
                                          "rank": "superfamily"
                                        },
                                        {
                                          "name": "Ulemosauridae",
                                          "rank": "family"
                                        }
                                      ],
                                      "creatureId": "ulemosaurus"
                                    }
                                  ]
                                }
                              ]
                            },
                            {
                              "name": "Gorgonopsia",
                              "rank": "suborder",
                              "children": [
                                {
                                  "name": "Estemmenosuchus",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Estemmenosuchida",
                                      "rank": "infraorder"
                                    },
                                    {
                                      "name": "Rhopalodontoidea",
                                      "rank": "superfamily"
                                    },
                                    {
                                      "name": "Estemmenosuchidae",
                                      "rank": "family"
                                    }
                                  ],
                                  "creatureId": "estemmenosuchus"
                                },
                                {
                                  "name": "Gorgonopidae",
                                  "rank": "family",
                                  "children": [
                                    {
                                      "name": "Gorgonopsinae",
                                      "rank": "subfamily",
                                      "children": [
                                        {
                                          "name": "Gorgonops",
                                          "rank": "genus",
                                          "creatureId": "gorgonops"
                                        },
                                        {
                                          "name": "Lycaenops",
                                          "rank": "genus",
                                          "creatureId": "lycaenops"
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Rubidgea atrox",
                                      "rank": "species",
                                      "via": [
                                        {
                                          "name": "Rubidgeinae",
                                          "rank": "subfamily"
                                        },
                                        {
                                          "name": "Rubidgeini",
                                          "rank": "tribe"
                                        },
                                        {
                                          "name": "Rubidgea",
                                          "rank": "genus"
                                        }
                                      ],
                                      "creatureId": "rubidgea"
                                    },
                                    {
                                      "name": "Sauroctonus",
                                      "rank": "genus",
                                      "via": [
                                        {
                                          "name": "Scylacopinae",
                                          "rank": "subfamily"
                                        }
                                      ],
                                      "creatureId": "sauroctonus"
                                    }
                                  ]
                                },
                                {
                                  "name": "Inostrancevia",
                                  "rank": "genus",
                                  "via": [
                                    {
                                      "name": "Gorgonopida",
                                      "rank": "infraorder"
                                    },
                                    {
                                      "name": "Rubidgeoidea",
                                      "rank": "superfamily"
                                    },
                                    {
                                      "name": "Inostranceviidae",
                                      "rank": "family"
                                    }
                                  ],
                                  "creatureId": "inostrancevia"
                                }
                              ]
                            },
                            {
                              "name": "Pristerognathus",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Therocephalia",
                                  "rank": "order"
                                },
                                {
                                  "name": "Pristerognathidae",
                                  "rank": "family"
                                },
                                {
                                  "name": "Pristerognathinae",
                                  "rank": "subfamily"
                                }
                              ],
                              "creatureId": "pristerognathus"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  "name": "Diplocaulus",
                  "rank": "genus",
                  "via": [
                    {
                      "name": "Lepospondyli",
                      "rank": "unranked clade"
                    },
                    {
                      "name": "Nectridea",
                      "rank": "unranked clade"
                    },
                    {
                      "name": "Diplocaulidae",
                      "rank": "family"
                    }
                  ],
                  "creatureId": "diplocaulus"
                },
                {
                  "name": "Temnospondyli",
                  "rank": "order",
                  "via": [
                    {
                      "name": "Amphibia",
                      "rank": "class"
                    }
                  ],
                  "children": [
                    {
                      "name": "Prionosuchus",
                      "rank": "genus",
                      "via": [
                        {
                          "name": "Archegosauroidea",
                          "rank": "superfamily"
                        },
                        {
                          "name": "Archegosauridae",
                          "rank": "family"
                        },
                        {
                          "name": "Platyoposaurinae",
                          "rank": "subfamily"
                        }
                      ],
                      "creatureId": "prionosuchus"
                    },
                    {
                      "name": "Rhachitomi",
                      "rank": "unranked clade",
                      "via": [
                        {
                          "name": "Eutemnospondyli",
                          "rank": "unranked clade"
                        }
                      ],
                      "children": [
                        {
                          "name": "Dissorophidae",
                          "rank": "family",
                          "via": [
                            {
                              "name": "Dissorophoidea",
                              "rank": "unranked clade"
                            },
                            {
                              "name": "Xerodromes",
                              "rank": "unranked clade"
                            },
                            {
                              "name": "Olsoniformes",
                              "rank": "unranked clade"
                            }
                          ],
                          "children": [
                            {
                              "name": "Cacops",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Eucacopinae",
                                  "rank": "unranked clade"
                                }
                              ],
                              "creatureId": "cacops"
                            },
                            {
                              "name": "Platyhystrix",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Platyhistricinae",
                                  "rank": "subfamily"
                                }
                              ],
                              "creatureId": "platyhystrix"
                            }
                          ]
                        },
                        {
                          "name": "Eryopiformes",
                          "rank": "unranked clade",
                          "children": [
                            {
                              "name": "Eryops",
                              "rank": "genus",
                              "via": [
                                {
                                  "name": "Eryopidae",
                                  "rank": "family"
                                },
                                {
                                  "name": "Eryopinae",
                                  "rank": "subfamily"
                                }
                              ],
                              "creatureId": "eryops"
                            },
                            {
                              "name": "Stereospondylomorpha",
                              "rank": "unranked clade",
                              "children": [
                                {
                                  "name": "Sclerocephalus",
                                  "rank": "genus",
                                  "creatureId": "sclerocephalus"
                                },
                                {
                                  "name": "Stereospondyli",
                                  "rank": "unranked clade",
                                  "children": [
                                    {
                                      "name": "Brachyopoidea",
                                      "rank": "superfamily",
                                      "children": [
                                        {
                                          "name": "Gerrothorax",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Plagiosauridae",
                                              "rank": "family"
                                            },
                                            {
                                              "name": "Plagiosaurinae",
                                              "rank": "subfamily"
                                            }
                                          ],
                                          "creatureId": "gerrothorax"
                                        },
                                        {
                                          "name": "Koolasuchus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Chigutisauridae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "koolasuchus"
                                        }
                                      ]
                                    },
                                    {
                                      "name": "Superstes",
                                      "rank": "unranked clade",
                                      "children": [
                                        {
                                          "name": "Mastodonsaurus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Capitosauria",
                                              "rank": "unranked clade"
                                            },
                                            {
                                              "name": "Capitosauroidea",
                                              "rank": "unranked clade"
                                            }
                                          ],
                                          "creatureId": "mastodonsaurus"
                                        },
                                        {
                                          "name": "Metoposaurus",
                                          "rank": "genus",
                                          "via": [
                                            {
                                              "name": "Trematosauria",
                                              "rank": "unranked clade"
                                            },
                                            {
                                              "name": "Trematosauroidea",
                                              "rank": "superfamily"
                                            },
                                            {
                                              "name": "Metoposauridae",
                                              "rank": "family"
                                            }
                                          ],
                                          "creatureId": "metoposaurus"
                                        }
                                      ]
                                    }
                                  ]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
