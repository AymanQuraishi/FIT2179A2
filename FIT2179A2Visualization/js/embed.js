const specs = {
  "area": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 230,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Fuel-mix direction",
      "subtitle": "National fuel shares over time."
    },
    "data": {
      "values": [
        {
          "year": 2023,
          "fuel": "Coal",
          "share": 46.0
        },
        {
          "year": 2023,
          "fuel": "Natural gas",
          "share": 17.1
        },
        {
          "year": 2023,
          "fuel": "Oil",
          "share": 1.8
        },
        {
          "year": 2023,
          "fuel": "Hydro",
          "share": 5.8
        },
        {
          "year": 2023,
          "fuel": "Other renewables",
          "share": 29.3
        },
        {
          "year": 2024,
          "fuel": "Coal",
          "share": 45.0
        },
        {
          "year": 2024,
          "fuel": "Natural gas",
          "share": 17.2
        },
        {
          "year": 2024,
          "fuel": "Oil",
          "share": 1.7
        },
        {
          "year": 2024,
          "fuel": "Hydro",
          "share": 5.0
        },
        {
          "year": 2024,
          "fuel": "Other renewables",
          "share": 31.1
        }
      ]
    },
    "mark": {
      "type": "area",
      "interpolate": "monotone"
    },
    "encoding": {
      "x": {
        "field": "year",
        "type": "ordinal",
        "title": null
      },
      "y": {
        "field": "share",
        "type": "quantitative",
        "title": "Share (%)",
        "stack": "normalize"
      },
      "color": {
        "field": "fuel",
        "type": "nominal",
        "scale": {
          "domain": [
            "Coal",
            "Natural gas",
            "Oil",
            "Hydro",
            "Other renewables"
          ],
          "range": [
            "#64748b",
            "#a7b2bf",
            "#cbd5e1",
            "#2563eb",
            "#14b8a6"
          ]
        }
      },
      "tooltip": [
        {
          "field": "year"
        },
        {
          "field": "fuel"
        },
        {
          "field": "share",
          "title": "Share (%)"
        }
      ]
    }
  },
  "dmo_bar": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 220,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "DMO price movement",
      "subtitle": "NSW shown as midpoint."
    },
    "data": {
      "values": [
        {
          "region": "NSW midpoint",
          "pct": -4.2,
          "dollar": -101.5
        },
        {
          "region": "South East QLD",
          "pct": -7.2,
          "dollar": -155
        },
        {
          "region": "South Australia",
          "pct": 1.4,
          "dollar": 33
        }
      ]
    },
    "mark": {
      "type": "bar",
      "cornerRadiusEnd": 6
    },
    "encoding": {
      "x": {
        "field": "pct",
        "type": "quantitative",
        "title": "Change (%)",
        "scale": {
          "domain": [
            -8,
            2
          ]
        }
      },
      "y": {
        "field": "region",
        "type": "nominal",
        "sort": {
          "field": "pct",
          "order": "ascending"
        },
        "title": null
      },
      "color": {
        "condition": {
          "test": "datum.pct < 0",
          "value": "#38bdf8"
        },
        "value": "#f59e0b"
      },
      "tooltip": [
        {
          "field": "region"
        },
        {
          "field": "pct",
          "title": "% change"
        },
        {
          "field": "dollar",
          "title": "Annual $ change"
        }
      ]
    }
  },
  "donut": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 230,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Generation mix, 2024",
      "subtitle": "Fuel share of national electricity generation."
    },
    "data": {
      "values": [
        {
          "fuel": "Coal",
          "group": "Fossil",
          "share": 45.0
        },
        {
          "fuel": "Natural gas",
          "group": "Fossil",
          "share": 17.2
        },
        {
          "fuel": "Oil",
          "group": "Fossil",
          "share": 1.7
        },
        {
          "fuel": "Hydro",
          "group": "Renewable",
          "share": 5.0
        },
        {
          "fuel": "Other renewables",
          "group": "Renewable",
          "share": 31.1
        }
      ]
    },
    "mark": {
      "type": "arc",
      "innerRadius": 55,
      "outerRadius": 90,
      "stroke": "white",
      "strokeWidth": 2
    },
    "encoding": {
      "theta": {
        "field": "share",
        "type": "quantitative"
      },
      "color": {
        "field": "fuel",
        "type": "nominal",
        "scale": {
          "domain": [
            "Coal",
            "Natural gas",
            "Oil",
            "Hydro",
            "Other renewables"
          ],
          "range": [
            "#64748b",
            "#a7b2bf",
            "#cbd5e1",
            "#2563eb",
            "#14b8a6"
          ]
        }
      },
      "tooltip": [
        {
          "field": "fuel"
        },
        {
          "field": "share",
          "title": "Share (%)"
        }
      ]
    }
  },
  "grouped": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 220,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Customer type comparison",
      "subtitle": "Households vs small businesses."
    },
    "data": {
      "values": [
        {
          "region": "NSW midpoint",
          "customer": "Residential",
          "pct": -4.2
        },
        {
          "region": "NSW midpoint",
          "customer": "Small business",
          "pct": -10.2
        },
        {
          "region": "SEQ",
          "customer": "Residential",
          "pct": -7.2
        },
        {
          "region": "SEQ",
          "customer": "Small business",
          "pct": -10.4
        },
        {
          "region": "SA",
          "customer": "Residential",
          "pct": 1.4
        },
        {
          "region": "SA",
          "customer": "Small business",
          "pct": -6.8
        }
      ]
    },
    "mark": {
      "type": "bar",
      "cornerRadiusEnd": 5
    },
    "encoding": {
      "x": {
        "field": "region",
        "type": "nominal",
        "title": null
      },
      "y": {
        "field": "pct",
        "type": "quantitative",
        "title": "Price change (%)",
        "scale": {
          "domain": [
            -13,
            3
          ]
        }
      },
      "xOffset": {
        "field": "customer"
      },
      "color": {
        "field": "customer",
        "type": "nominal",
        "scale": {
          "domain": [
            "Residential",
            "Small business"
          ],
          "range": [
            "#38bdf8",
            "#facc15"
          ]
        }
      },
      "tooltip": [
        {
          "field": "region"
        },
        {
          "field": "customer"
        },
        {
          "field": "pct",
          "title": "% change"
        }
      ]
    }
  },
  "heatmap": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 230,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Tariff type matters",
      "subtitle": "Blue = decrease, grey = flat, pink = increase."
    },
    "data": {
      "values": [
        {
          "region": "NSW midpoint",
          "tariff": "Residential flat",
          "pct": -4.2,
          "status": "Price decrease"
        },
        {
          "region": "NSW midpoint",
          "tariff": "Residential TOU",
          "pct": -5.7,
          "status": "Price decrease"
        },
        {
          "region": "NSW midpoint",
          "tariff": "Small business flat",
          "pct": -10.2,
          "status": "Price decrease"
        },
        {
          "region": "NSW midpoint",
          "tariff": "Small business TOU",
          "pct": -15.2,
          "status": "Price decrease"
        },
        {
          "region": "SEQ",
          "tariff": "Residential flat",
          "pct": -7.2,
          "status": "Price decrease"
        },
        {
          "region": "SEQ",
          "tariff": "Residential TOU",
          "pct": -10.7,
          "status": "Price decrease"
        },
        {
          "region": "SEQ",
          "tariff": "Small business flat",
          "pct": -10.4,
          "status": "Price decrease"
        },
        {
          "region": "SEQ",
          "tariff": "Small business TOU",
          "pct": -14.0,
          "status": "Price decrease"
        },
        {
          "region": "SA",
          "tariff": "Residential flat",
          "pct": 1.4,
          "status": "Price increase"
        },
        {
          "region": "SA",
          "tariff": "Residential TOU",
          "pct": -1.1,
          "status": "Little change"
        },
        {
          "region": "SA",
          "tariff": "Small business flat",
          "pct": -6.8,
          "status": "Price decrease"
        },
        {
          "region": "SA",
          "tariff": "Small business TOU",
          "pct": -12.1,
          "status": "Price decrease"
        }
      ]
    },
    "mark": {
      "type": "rect",
      "cornerRadius": 5,
      "stroke": "white",
      "strokeWidth": 1
    },
    "encoding": {
      "x": {
        "field": "region",
        "type": "nominal",
        "title": null
      },
      "y": {
        "field": "tariff",
        "type": "nominal",
        "title": null
      },
      "color": {
        "field": "status",
        "type": "nominal",
        "title": "Price movement",
        "scale": {
          "domain": [
            "Price decrease",
            "Little change",
            "Price increase"
          ],
          "range": [
            "#7cc7f2",
            "#e5e7eb",
            "#f472b6"
          ]
        },
        "legend": {
          "orient": "bottom"
        }
      },
      "tooltip": [
        {
          "field": "region",
          "title": "Region"
        },
        {
          "field": "tariff",
          "title": "Tariff type"
        },
        {
          "field": "pct",
          "title": "Price change (%)",
          "format": ".1f"
        },
        {
          "field": "status",
          "title": "Movement"
        }
      ]
    }
  },
  "lollipop": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 215,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Annual bill impact",
      "subtitle": "Negative values mean lower bills."
    },
    "data": {
      "values": [
        {
          "region": "NSW midpoint",
          "pct": -4.2,
          "dollar": -101.5
        },
        {
          "region": "South East QLD",
          "pct": -7.2,
          "dollar": -155
        },
        {
          "region": "South Australia",
          "pct": 1.4,
          "dollar": 33
        }
      ]
    },
    "layer": [
      {
        "mark": {
          "type": "rule",
          "strokeWidth": 3
        },
        "encoding": {
          "x": {
            "datum": 0,
            "type": "quantitative"
          },
          "x2": {
            "field": "dollar",
            "type": "quantitative"
          },
          "y": {
            "field": "region",
            "type": "nominal",
            "sort": {
              "field": "dollar",
              "order": "ascending"
            },
            "title": null
          },
          "color": {
            "condition": {
              "test": "datum.dollar < 0",
              "value": "#38bdf8"
            },
            "value": "#f59e0b"
          }
        }
      },
      {
        "mark": {
          "type": "point",
          "filled": true,
          "size": 125
        },
        "encoding": {
          "x": {
            "field": "dollar",
            "type": "quantitative",
            "title": "AUD/year",
            "scale": {
              "domain": [
                -170,
                45
              ]
            }
          },
          "y": {
            "field": "region",
            "type": "nominal",
            "title": null,
            "sort": {
              "field": "dollar",
              "order": "ascending"
            }
          },
          "color": {
            "condition": {
              "test": "datum.dollar < 0",
              "value": "#38bdf8"
            },
            "value": "#f59e0b"
          },
          "tooltip": [
            {
              "field": "region",
              "title": "Region"
            },
            {
              "field": "dollar",
              "title": "Annual $ change",
              "format": ".1f"
            },
            {
              "field": "pct",
              "title": "Price change (%)",
              "format": ".1f"
            }
          ]
        }
      },
      {
        "mark": {
          "type": "text",
          "fontSize": 10,
          "fontWeight": "bold",
          "dx": 8,
          "align": "left",
          "color": "#111827"
        },
        "encoding": {
          "x": {
            "field": "dollar",
            "type": "quantitative"
          },
          "y": {
            "field": "region",
            "type": "nominal",
            "sort": {
              "field": "dollar",
              "order": "ascending"
            }
          },
          "text": {
            "field": "dollar",
            "format": "+.0f"
          }
        }
      }
    ]
  },
  "map": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 520,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Renewable electricity share, 2024",
      "subtitle": "ACT is grouped with NSW."
    },
    "projection": {
      "type": "mercator",
      "center": [
        134,
        -29.5
      ],
      "scale": 640
    },
    "layer": [
      {
        "data": {
          "url": "data/australia_states.geojson",
          "format": {
            "type": "json",
            "property": "features"
          }
        },
        "mark": {
          "type": "geoshape",
          "stroke": "#ffffff",
          "strokeWidth": 1.8
        },
        "encoding": {
          "color": {
            "field": "properties.renewable",
            "type": "quantitative",
            "title": "Renewable share (%)",
            "scale": {
              "domain": [
                0,
                25,
                50,
                75,
                100
              ],
              "range": [
                "#8ea0b3",
                "#61aee8",
                "#31bbb6",
                "#72e0d3",
                "#a3f5e8"
              ]
            },
            "legend": {
              "orient": "bottom",
              "gradientLength": 250,
              "format": ".0f"
            }
          },
          "tooltip": [
            {
              "field": "properties.name",
              "type": "nominal",
              "title": "State / territory"
            },
            {
              "field": "properties.renewable",
              "type": "quantitative",
              "title": "Renewable share (%)",
              "format": ".1f"
            },
            {
              "field": "properties.fossil",
              "type": "quantitative",
              "title": "Fossil share (%)",
              "format": ".1f"
            }
          ]
        }
      },
      {
        "data": {
          "url": "data/map_labels.csv"
        },
        "mark": {
          "type": "text",
          "fontWeight": "bold",
          "fontSize": 10,
          "color": "#111827",
          "stroke": "white",
          "strokeWidth": 0.8
        },
        "encoding": {
          "longitude": {
            "field": "lon",
            "type": "quantitative"
          },
          "latitude": {
            "field": "lat",
            "type": "quantitative"
          },
          "text": {
            "field": "state",
            "type": "nominal"
          }
        }
      }
    ]
  },
  "renew_rank": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 220,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Renewable components",
      "subtitle": "Hydro and other renewables."
    },
    "data": {
      "values": [
        {
          "fuel": "Other renewables",
          "share": 31.1
        },
        {
          "fuel": "Hydro",
          "share": 5.0
        }
      ]
    },
    "mark": {
      "type": "bar",
      "cornerRadiusEnd": 6
    },
    "encoding": {
      "x": {
        "field": "share",
        "type": "quantitative",
        "title": "Share of total generation (%)",
        "scale": {
          "domain": [
            0,
            35
          ]
        }
      },
      "y": {
        "field": "fuel",
        "type": "nominal",
        "sort": "-x",
        "title": null
      },
      "color": {
        "field": "fuel",
        "type": "nominal",
        "scale": {
          "domain": [
            "Other renewables",
            "Hydro"
          ],
          "range": [
            "#14b8a6",
            "#2563eb"
          ]
        },
        "legend": null
      },
      "tooltip": [
        {
          "field": "fuel"
        },
        {
          "field": "share",
          "title": "Share (%)"
        }
      ]
    }
  },
  "scatter": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 230,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Renewable share vs fossil reliance",
      "subtitle": "Each point is a state/territory grouping."
    },
    "data": {
      "values": [
        {
          "state": "WA",
          "name": "Western Australia",
          "renewable": 19.5,
          "fossil": 80.6,
          "x": 0,
          "y": 2
        },
        {
          "state": "NT",
          "name": "Northern Territory",
          "renewable": 7.5,
          "fossil": 92.5,
          "x": 1,
          "y": 1
        },
        {
          "state": "QLD",
          "name": "Queensland",
          "renewable": 28.6,
          "fossil": 71.3,
          "x": 2,
          "y": 1
        },
        {
          "state": "SA",
          "name": "South Australia",
          "renewable": 74.3,
          "fossil": 25.8,
          "x": 1,
          "y": 2
        },
        {
          "state": "NSW+ACT",
          "name": "New South Wales + ACT",
          "renewable": 36.8,
          "fossil": 63.2,
          "x": 2,
          "y": 2
        },
        {
          "state": "VIC",
          "name": "Victoria",
          "renewable": 40.5,
          "fossil": 59.5,
          "x": 2,
          "y": 3
        },
        {
          "state": "TAS",
          "name": "Tasmania",
          "renewable": 94.7,
          "fossil": 5.3,
          "x": 2,
          "y": 4
        }
      ]
    },
    "mark": {
      "type": "circle",
      "opacity": 0.88,
      "stroke": "white",
      "strokeWidth": 1.5,
      "size": 170
    },
    "encoding": {
      "x": {
        "field": "fossil",
        "type": "quantitative",
        "title": "Fossil share (%)",
        "scale": {
          "domain": [
            0,
            100
          ]
        }
      },
      "y": {
        "field": "renewable",
        "type": "quantitative",
        "title": "Renewable share (%)",
        "scale": {
          "domain": [
            0,
            100
          ]
        }
      },
      "color": {
        "field": "renewable",
        "type": "quantitative",
        "scale": {
          "domain": [
            0,
            100
          ],
          "range": [
            "#60a5fa",
            "#99f6e4"
          ]
        },
        "legend": null
      },
      "tooltip": [
        {
          "field": "name"
        },
        {
          "field": "fossil",
          "title": "Fossil share (%)"
        },
        {
          "field": "renewable",
          "title": "Renewable share (%)"
        }
      ]
    }
  },
  "slope": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 220,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "One-year movement",
      "subtitle": "Change from 2023 to 2024."
    },
    "data": {
      "values": [
        {
          "category": "Renewables",
          "year": "2023",
          "share": 35.1
        },
        {
          "category": "Renewables",
          "year": "2024",
          "share": 36.1
        },
        {
          "category": "Fossil fuels",
          "year": "2023",
          "share": 64.9
        },
        {
          "category": "Fossil fuels",
          "year": "2024",
          "share": 63.9
        },
        {
          "category": "Coal",
          "year": "2023",
          "share": 46.0
        },
        {
          "category": "Coal",
          "year": "2024",
          "share": 45.0
        }
      ]
    },
    "mark": {
      "type": "line",
      "point": {
        "filled": true,
        "size": 75
      },
      "strokeWidth": 3
    },
    "encoding": {
      "x": {
        "field": "year",
        "type": "ordinal",
        "title": null
      },
      "y": {
        "field": "share",
        "type": "quantitative",
        "title": "Share (%)",
        "scale": {
          "domain": [
            30,
            70
          ]
        }
      },
      "color": {
        "field": "category",
        "type": "nominal",
        "scale": {
          "domain": [
            "Renewables",
            "Fossil fuels",
            "Coal"
          ],
          "range": [
            "#14b8a6",
            "#f97316",
            "#64748b"
          ]
        }
      },
      "tooltip": [
        {
          "field": "category"
        },
        {
          "field": "year"
        },
        {
          "field": "share",
          "title": "Share (%)"
        }
      ]
    }
  },
  "split": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 200,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Renewable vs fossil",
      "subtitle": "Fossil still holds the larger share."
    },
    "data": {
      "values": [
        {
          "source": "Renewable",
          "share": 36.1
        },
        {
          "source": "Fossil",
          "share": 63.9
        }
      ]
    },
    "layer": [
      {
        "mark": {
          "type": "bar",
          "cornerRadiusEnd": 6
        },
        "encoding": {
          "x": {
            "field": "share",
            "type": "quantitative",
            "title": "Share (%)",
            "scale": {
              "domain": [
                0,
                70
              ]
            }
          },
          "y": {
            "field": "source",
            "type": "nominal",
            "title": null
          },
          "color": {
            "field": "source",
            "type": "nominal",
            "scale": {
              "domain": [
                "Renewable",
                "Fossil"
              ],
              "range": [
                "#14b8a6",
                "#f97316"
              ]
            },
            "legend": null
          },
          "tooltip": [
            {
              "field": "source"
            },
            {
              "field": "share",
              "title": "Share (%)"
            }
          ]
        }
      },
      {
        "mark": {
          "type": "text",
          "align": "left",
          "dx": 5,
          "fontWeight": "bold",
          "color": "#111827"
        },
        "encoding": {
          "x": {
            "field": "share",
            "type": "quantitative"
          },
          "y": {
            "field": "source",
            "type": "nominal"
          },
          "text": {
            "field": "share",
            "format": ".1f"
          }
        }
      }
    ]
  },
  "target": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 180,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Progress to 2030 target",
      "subtitle": "Current share compared with 82% target."
    },
    "data": {
      "values": [
        {
          "metric": "2024 renewable share",
          "value": 36.1,
          "type": "Current"
        },
        {
          "metric": "2030 target",
          "value": 82,
          "type": "Target"
        }
      ]
    },
    "layer": [
      {
        "mark": {
          "type": "bar",
          "height": 28,
          "cornerRadiusEnd": 7
        },
        "encoding": {
          "x": {
            "field": "value",
            "type": "quantitative",
            "title": "Renewable share (%)",
            "scale": {
              "domain": [
                0,
                100
              ]
            }
          },
          "y": {
            "field": "metric",
            "type": "nominal",
            "title": null
          },
          "color": {
            "field": "type",
            "type": "nominal",
            "scale": {
              "domain": [
                "Current",
                "Target"
              ],
              "range": [
                "#14b8a6",
                "#facc15"
              ]
            },
            "legend": null
          },
          "tooltip": [
            {
              "field": "metric"
            },
            {
              "field": "value",
              "title": "Percent"
            }
          ]
        }
      },
      {
        "mark": {
          "type": "text",
          "align": "left",
          "dx": 8,
          "fontWeight": "bold",
          "color": "#111827"
        },
        "encoding": {
          "x": {
            "field": "value",
            "type": "quantitative"
          },
          "y": {
            "field": "metric",
            "type": "nominal"
          },
          "text": {
            "field": "value",
            "format": ".1f"
          }
        }
      }
    ]
  },
  "tile_map": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 230,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Equal-space state comparison",
      "subtitle": "Land size removed."
    },
    "data": {
      "values": [
        {
          "state": "WA",
          "name": "Western Australia",
          "renewable": 19.5,
          "fossil": 80.6,
          "x": 0,
          "y": 2
        },
        {
          "state": "NT",
          "name": "Northern Territory",
          "renewable": 7.5,
          "fossil": 92.5,
          "x": 1,
          "y": 1
        },
        {
          "state": "QLD",
          "name": "Queensland",
          "renewable": 28.6,
          "fossil": 71.3,
          "x": 2,
          "y": 1
        },
        {
          "state": "SA",
          "name": "South Australia",
          "renewable": 74.3,
          "fossil": 25.8,
          "x": 1,
          "y": 2
        },
        {
          "state": "NSW+ACT",
          "name": "New South Wales + ACT",
          "renewable": 36.8,
          "fossil": 63.2,
          "x": 2,
          "y": 2
        },
        {
          "state": "VIC",
          "name": "Victoria",
          "renewable": 40.5,
          "fossil": 59.5,
          "x": 2,
          "y": 3
        },
        {
          "state": "TAS",
          "name": "Tasmania",
          "renewable": 94.7,
          "fossil": 5.3,
          "x": 2,
          "y": 4
        }
      ]
    },
    "layer": [
      {
        "mark": {
          "type": "rect",
          "cornerRadius": 7,
          "stroke": "white",
          "strokeWidth": 2
        },
        "encoding": {
          "x": {
            "field": "x",
            "type": "ordinal",
            "axis": null
          },
          "y": {
            "field": "y",
            "type": "ordinal",
            "sort": "descending",
            "axis": null
          },
          "color": {
            "field": "renewable",
            "type": "quantitative",
            "title": "Renewable share (%)",
            "scale": {
              "domain": [
                0,
                100
              ],
              "range": [
                "#60a5fa",
                "#99f6e4"
              ]
            }
          },
          "tooltip": [
            {
              "field": "name"
            },
            {
              "field": "renewable",
              "title": "Renewable share (%)"
            },
            {
              "field": "fossil",
              "title": "Fossil share (%)"
            }
          ]
        }
      },
      {
        "mark": {
          "type": "text",
          "fontWeight": "bold",
          "fontSize": 13,
          "color": "#111827"
        },
        "encoding": {
          "x": {
            "field": "x",
            "type": "ordinal",
            "axis": null
          },
          "y": {
            "field": "y",
            "type": "ordinal",
            "sort": "descending",
            "axis": null
          },
          "text": {
            "field": "state"
          }
        }
      }
    ]
  },
  "waffle": {
    "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
    "width": "container",
    "height": 250,
    "background": "transparent",
    "config": {
      "background": "transparent",
      "view": {
        "stroke": null
      },
      "axis": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "gridColor": "#dde7f0",
        "domainColor": "#cbd5e1",
        "tickColor": "#cbd5e1",
        "labelFontSize": 9,
        "titleFontSize": 9
      },
      "legend": {
        "labelColor": "#374151",
        "titleColor": "#111827",
        "orient": "bottom",
        "labelFontSize": 10,
        "titleFontSize": 10
      },
      "title": {
        "color": "#111827",
        "subtitleColor": "#64748b",
        "fontSize": 12,
        "fontWeight": 700,
        "anchor": "middle",
        "subtitleFontSize": 10,
        "limit": 240,
        "subtitleLimit": 240
      }
    },
    "title": {
      "text": "Electricity mix as 100 squares",
      "subtitle": "Each square is about 1%."
    },
    "data": {
      "values": [
        {
          "x": 0,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 5,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 6,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 7,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 8,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 9,
          "y": 9,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 0,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 5,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 6,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 7,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 8,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 9,
          "y": 8,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 0,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 5,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 6,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 7,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 8,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 9,
          "y": 7,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 0,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 5,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 6,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 7,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 8,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 9,
          "y": 6,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 0,
          "y": 5,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 5,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 5,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 5,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 5,
          "fuel": "Coal",
          "group": "Fossil"
        },
        {
          "x": 5,
          "y": 5,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 6,
          "y": 5,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 7,
          "y": 5,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 8,
          "y": 5,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 9,
          "y": 5,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 0,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 5,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 6,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 7,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 8,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 9,
          "y": 4,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 0,
          "y": 3,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 1,
          "y": 3,
          "fuel": "Natural gas",
          "group": "Fossil"
        },
        {
          "x": 2,
          "y": 3,
          "fuel": "Oil",
          "group": "Fossil"
        },
        {
          "x": 3,
          "y": 3,
          "fuel": "Oil",
          "group": "Fossil"
        },
        {
          "x": 4,
          "y": 3,
          "fuel": "Hydro",
          "group": "Renewable"
        },
        {
          "x": 5,
          "y": 3,
          "fuel": "Hydro",
          "group": "Renewable"
        },
        {
          "x": 6,
          "y": 3,
          "fuel": "Hydro",
          "group": "Renewable"
        },
        {
          "x": 7,
          "y": 3,
          "fuel": "Hydro",
          "group": "Renewable"
        },
        {
          "x": 8,
          "y": 3,
          "fuel": "Hydro",
          "group": "Renewable"
        },
        {
          "x": 9,
          "y": 3,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 0,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 1,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 2,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 3,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 4,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 5,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 6,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 7,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 8,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 9,
          "y": 2,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 0,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 1,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 2,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 3,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 4,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 5,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 6,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 7,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 8,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 9,
          "y": 1,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 0,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 1,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 2,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 3,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 4,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 5,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 6,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 7,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 8,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        },
        {
          "x": 9,
          "y": 0,
          "fuel": "Other renewables",
          "group": "Renewable"
        }
      ]
    },
    "mark": {
      "type": "square",
      "size": 310
    },
    "encoding": {
      "x": {
        "field": "x",
        "type": "ordinal",
        "axis": null
      },
      "y": {
        "field": "y",
        "type": "ordinal",
        "axis": null
      },
      "color": {
        "field": "fuel",
        "type": "nominal",
        "scale": {
          "domain": [
            "Coal",
            "Natural gas",
            "Oil",
            "Hydro",
            "Other renewables"
          ],
          "range": [
            "#64748b",
            "#a7b2bf",
            "#cbd5e1",
            "#2563eb",
            "#14b8a6"
          ]
        }
      },
      "tooltip": [
        {
          "field": "fuel"
        },
        {
          "field": "group"
        }
      ]
    }
  }
};

function renderAllCharts() {
  if (typeof vegaEmbed === "undefined") {
    document.querySelectorAll(".vis").forEach(el => {
      el.innerHTML = '<div class="error">Vega libraries did not load. Check your internet connection and refresh.</div>';
    });
    return;
  }

  Object.entries(specs).forEach(([id, spec]) => {
    const target = document.getElementById(id);
    if (!target) return;

    vegaEmbed("#" + id, spec, {
      actions: false,
      renderer: "canvas"
    }).catch(error => {
      console.error("Chart failed:", id, error);
      target.innerHTML = '<div class="error"><strong>Chart failed:</strong> ' + id + '<br><small>' + error.message + '</small></div>';
    });
  });
}

window.addEventListener("DOMContentLoaded", renderAllCharts);
