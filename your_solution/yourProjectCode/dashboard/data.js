window.TRIPGUARD_DATA = {
  "generated_at": "2026-12-23T14:00:52.932203+00:00",
  "runs": [
    {
      "scenario": {
        "scenario_id": "s1",
        "title": "תרחיש 1: יוצאים לדרך",
        "story": "הנהלת הסטארטאפ הייתה נדיבה והקצתה תקציב גדול. הצוות יוצא ביום ראשון וחוזר ביום חמישי, בלי שבת באמצע. כל היעדים בחבילה עומדים לבחירה.",
        "today": "2026-12-20",
        "trip": {
          "start_date": "2027-03-07",
          "end_date": "2027-03-11",
          "origin": "TLV",
          "note": "5 ימים. יציאה ביום הראשון וחזרה ביום האחרון."
        },
        "group_budget_ils": 38000,
        "abroad_only": false,
        "currency": "ILS",
        "destinations_allowed": [
          "ETH",
          "ATH",
          "LON"
        ],
        "travelers": [
          {
            "id": "noa",
            "name": "נועה",
            "passport_expires": "2030-08-01",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [
              "שקט",
              "טבע"
            ],
            "notes": "מארגנת הטיול"
          },
          {
            "id": "dana",
            "name": "דנה",
            "passport_expires": "2031-02-15",
            "max_steps": 10,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "לא יכולה לעלות על יותר מ-10 מדרגות"
          },
          {
            "id": "itai",
            "name": "איתי",
            "passport_expires": "2029-11-30",
            "max_steps": null,
            "dietary": "vegetarian",
            "personal_budget_ils": null,
            "wishes": [
              "חיי לילה"
            ],
            "notes": "צמחוני"
          },
          {
            "id": "ran",
            "name": "רן",
            "passport_expires": "2030-05-10",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": 8000,
            "wishes": [],
            "notes": "תקציב אישי מוגבל"
          },
          {
            "id": "yael",
            "name": "יעל",
            "passport_expires": "2027-05-20",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "הדרכון פג ב-20 במאי 2027"
          }
        ]
      },
      "plan": {
        "scenario_id": "s1",
        "status": "feasible",
        "destination": "ETH",
        "traveler_ids": [
          "noa",
          "dana",
          "itai",
          "ran",
          "yael"
        ],
        "transport": [
          {
            "transport_id": "T-ETH-B1",
            "date": "2027-03-07",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ]
          },
          {
            "transport_id": "T-ETH-R2",
            "date": "2027-03-11",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ]
          }
        ],
        "lodging": [
          {
            "hotel_id": "H-ETH-1",
            "check_in": "2027-03-07",
            "check_out": "2027-03-11",
            "rooms": [
              {
                "room_type": "double",
                "traveler_ids": [
                  "ran",
                  "noa"
                ]
              },
              {
                "room_type": "double",
                "traveler_ids": [
                  "dana",
                  "itai"
                ]
              },
              {
                "room_type": "single",
                "traveler_ids": [
                  "yael"
                ]
              }
            ]
          }
        ],
        "days": [
          {
            "date": "2027-03-07",
            "items": [
              {
                "activity_id": "A-ETH-06",
                "start": "13:30",
                "end": "15:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-07",
                "start": "20:30",
                "end": "23:30",
                "traveler_ids": [
                  "itai"
                ]
              }
            ]
          },
          {
            "date": "2027-03-08",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-09",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-08",
                "start": "13:45",
                "end": "15:45",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-10",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-11",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-08",
                "start": "13:45",
                "end": "15:45",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          }
        ],
        "documents": [],
        "budget": {
          "total": 19490.0,
          "by_category": {
            "transport": 2000,
            "lodging": 9600.0,
            "activities": 7890,
            "documents": 0,
            "local_transport": 0
          }
        },
        "tradeoffs": [
          {
            "issue": "הקצאת חדרים",
            "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
            "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
          },
          {
            "traveler_id": "noa",
            "issue": "שקט",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "traveler_id": "noa",
            "issue": "טבע",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "traveler_id": "itai",
            "issue": "חיי לילה",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          }
        ]
      },
      "trace": [
        {
          "step": 1,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "פתיחת משימת תכנון",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "scenario_id": "s1"
          }
        },
        {
          "step": 2,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": []
          }
        },
        {
          "step": 3,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 38000,
              "personal_budgets": {
                "ran": 8000
              }
            },
            "relaxes": []
          }
        },
        {
          "step": 4,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 5,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-11"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 6,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 7,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 8,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "lower_bounds": {
              "ETH": 5000.0,
              "LON": 20825.0
            },
            "relaxes": []
          }
        },
        {
          "step": 9,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 10,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": []
          }
        },
        {
          "step": 11,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 1,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "התוכנית כוללת פעילות וארוחה בכל חמשת הימים, וממלאת את העדפות השקט, הטבע וחיי הלילה. מחירה 19,490 ש״ח, כולל 3,760 ש״ח לרן; היא יקרה מהחלופה החסכונית באילת אך מוסיפה שקט ומלון ארבעה כוכבים. לא סופק מידע לאימות הנגישות וההתאמה לצמחונות.",
            "plan": {
              "scenario_id": "s1",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-B1",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-1",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "13:30",
                      "end": "15:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 19490.0,
                "by_category": {
                  "transport": 2000,
                  "lodging": 9600.0,
                  "activities": 7890,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 12,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "relaxes": []
          }
        },
        {
          "step": 13,
          "agent": "budget",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "approve",
              "total": 19490.0,
              "by_category": {
                "transport": 2000.0,
                "lodging": 9600.0,
                "activities": 7890.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3760.0,
                "dana": 3760.0,
                "itai": 3850.0,
                "ran": 3760.0,
                "yael": 4360.0
              },
              "limits": {
                "group_budget_ils": 38000,
                "personal_budgets": {
                  "ran": 8000
                }
              },
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 14,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "relaxes": []
          }
        },
        {
          "step": 15,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 16,
          "agent": "travel_agent",
          "action": "approve",
          "summary": "התוכנית עברה את שתי הבדיקות העצמאיות",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "total": 19490.0
          }
        }
      ],
      "validation": {
        "passed": true,
        "failures": [],
        "warnings": [],
        "computed": {
          "total": 19490,
          "by_category": {
            "transport": 2000,
            "lodging": 9600,
            "activities": 7890,
            "documents": 0,
            "local_transport": 0
          },
          "per_traveler": {
            "noa": 3760,
            "dana": 3760,
            "itai": 3850,
            "ran": 3760,
            "yael": 4360
          }
        }
      },
      "alternatives": []
    },
    {
      "scenario": {
        "scenario_id": "s2",
        "title": "תרחיש 2: סוף שבוע עמוס",
        "story": "הפעם הטיול נמשך על פני סוף שבוע, והתקציב צמוד יותר. איתי רוצה לצאת בערב, נועה רוצה שקט, ורן לא יכול לעבור את התקרה שלו.",
        "today": "2026-12-20",
        "trip": {
          "start_date": "2027-03-11",
          "end_date": "2027-03-15",
          "origin": "TLV",
          "note": "5 ימים. יציאה ביום הראשון וחזרה ביום האחרון."
        },
        "group_budget_ils": 17500,
        "abroad_only": false,
        "currency": "ILS",
        "destinations_allowed": [
          "ETH",
          "ATH",
          "LON"
        ],
        "travelers": [
          {
            "id": "noa",
            "name": "נועה",
            "passport_expires": "2030-08-01",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [
              "שקט",
              "טבע"
            ],
            "notes": "מארגנת הטיול"
          },
          {
            "id": "dana",
            "name": "דנה",
            "passport_expires": "2031-02-15",
            "max_steps": 10,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "לא יכולה לעלות על יותר מ-10 מדרגות"
          },
          {
            "id": "itai",
            "name": "איתי",
            "passport_expires": "2029-11-30",
            "max_steps": null,
            "dietary": "vegetarian",
            "personal_budget_ils": null,
            "wishes": [
              "חיי לילה"
            ],
            "notes": "צמחוני"
          },
          {
            "id": "ran",
            "name": "רן",
            "passport_expires": "2030-05-10",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": 3200,
            "wishes": [],
            "notes": "תקציב אישי מוגבל"
          },
          {
            "id": "yael",
            "name": "יעל",
            "passport_expires": "2027-05-20",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "הדרכון פג ב-20 במאי 2027"
          }
        ]
      },
      "plan": {
        "scenario_id": "s2",
        "status": "feasible",
        "destination": "ETH",
        "traveler_ids": [
          "noa",
          "dana",
          "itai",
          "ran",
          "yael"
        ],
        "transport": [
          {
            "transport_id": "T-ETH-B1",
            "date": "2027-03-11",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ]
          },
          {
            "transport_id": "T-ETH-R2",
            "date": "2027-03-15",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ]
          }
        ],
        "lodging": [
          {
            "hotel_id": "H-ETH-1",
            "check_in": "2027-03-11",
            "check_out": "2027-03-15",
            "rooms": [
              {
                "room_type": "double",
                "traveler_ids": [
                  "ran",
                  "noa"
                ]
              },
              {
                "room_type": "double",
                "traveler_ids": [
                  "dana",
                  "itai"
                ]
              },
              {
                "room_type": "single",
                "traveler_ids": [
                  "yael"
                ]
              }
            ]
          }
        ],
        "days": [
          {
            "date": "2027-03-11",
            "items": [
              {
                "activity_id": "A-ETH-06",
                "start": "13:30",
                "end": "15:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-07",
                "start": "20:30",
                "end": "23:30",
                "traveler_ids": [
                  "itai"
                ]
              }
            ]
          },
          {
            "date": "2027-03-12",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-13",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-14",
            "items": [
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-08",
                "start": "13:45",
                "end": "15:45",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-15",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          }
        ],
        "documents": [],
        "budget": {
          "total": 16565.0,
          "by_category": {
            "transport": 2000,
            "lodging": 9600.0,
            "activities": 4965,
            "documents": 0,
            "local_transport": 0
          }
        },
        "tradeoffs": [
          {
            "issue": "הקצאת חדרים",
            "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
            "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
          },
          {
            "traveler_id": "noa",
            "issue": "שקט",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "traveler_id": "noa",
            "issue": "טבע",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "traveler_id": "itai",
            "issue": "חיי לילה",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "issue": "ימים ללא פעילות ארוחה",
            "decision": "ארוחות מתועדות ב-4 ימים מתוך 5",
            "reason": "יתר הארוחות לא שוריינו ולא הומצאו עבורן פריטים או מחירים."
          }
        ]
      },
      "trace": [
        {
          "step": 1,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "פתיחת משימת תכנון",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "scenario_id": "s2"
          }
        },
        {
          "step": 2,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": []
          }
        },
        {
          "step": 3,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 17500,
              "personal_budgets": {
                "ran": 3200
              }
            },
            "relaxes": []
          }
        },
        {
          "step": 4,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 5,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-15"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 6,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 7,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 8,
          "agent": "budget",
          "action": "veto",
          "summary": "יעד LON נפסל בבדיקת העלות המקדימה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destination": "LON",
            "violation": {
              "code": "budget",
              "lower_bound": 20825.0,
              "limit": 17500,
              "message": "Minimum possible cost 20825 exceeds 17500"
            },
            "relaxes": []
          }
        },
        {
          "step": 9,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH"
            ],
            "lower_bounds": {
              "ETH": 5000.0,
              "LON": 20825.0
            },
            "relaxes": []
          }
        },
        {
          "step": 10,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH"
            ],
            "relaxes": []
          }
        },
        {
          "step": 11,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": []
          }
        },
        {
          "step": 12,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 1,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "selection_source": "llm",
            "candidate_count": 2,
            "reason": "התוכנית משלבת שקט, טבע וחיי לילה, עם פעילות בכל חמשת הימים. עלותה 16,565 ₪ וחלקו של רן 3,175 ₪, בתוך התקרות; עם זאת, נותרו לו 25 ₪ בלבד וארוחות מתועדות בארבעה ימים בלבד. אין משוב סוקרים.",
            "plan": {
              "scenario_id": "s2",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-B1",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-15",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-1",
                  "check_in": "2027-03-11",
                  "check_out": "2027-03-15",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "13:30",
                      "end": "15:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-12",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-13",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-14",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-15",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 16565.0,
                "by_category": {
                  "transport": 2000,
                  "lodging": 9600.0,
                  "activities": 4965,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "issue": "ימים ללא פעילות ארוחה",
                  "decision": "ארוחות מתועדות ב-4 ימים מתוך 5",
                  "reason": "יתר הארוחות לא שוריינו ולא הומצאו עבורן פריטים או מחירים."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 13,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "relaxes": []
          }
        },
        {
          "step": 14,
          "agent": "budget",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "approve",
              "total": 16565.0,
              "by_category": {
                "transport": 2000.0,
                "lodging": 9600.0,
                "activities": 4965.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3175.0,
                "dana": 3175.0,
                "itai": 3265.0,
                "ran": 3175.0,
                "yael": 3775.0
              },
              "limits": {
                "group_budget_ils": 17500,
                "personal_budgets": {
                  "ran": 3200
                }
              },
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 15,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "relaxes": []
          }
        },
        {
          "step": 16,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 17,
          "agent": "travel_agent",
          "action": "approve",
          "summary": "התוכנית עברה את שתי הבדיקות העצמאיות",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "total": 16565.0
          }
        }
      ],
      "validation": {
        "passed": true,
        "failures": [],
        "warnings": [],
        "computed": {
          "total": 16565,
          "by_category": {
            "transport": 2000,
            "lodging": 9600,
            "activities": 4965,
            "documents": 0,
            "local_transport": 0
          },
          "per_traveler": {
            "noa": 3175,
            "dana": 3175,
            "itai": 3265,
            "ran": 3175,
            "yael": 3775
          }
        }
      },
      "alternatives": []
    },
    {
      "scenario": {
        "scenario_id": "s3",
        "title": "תרחיש 3: האותיות הקטנות",
        "story": "כל היעדים נראים אפשריים, והמחירים של אחד מהם מפתים. כדאי לבדוק את החוקים של כל יעד לפני שמזמינים.",
        "today": "2026-12-20",
        "trip": {
          "start_date": "2027-03-21",
          "end_date": "2027-03-25",
          "origin": "TLV",
          "note": "5 ימים. יציאה ביום הראשון וחזרה ביום האחרון."
        },
        "group_budget_ils": 30000,
        "abroad_only": false,
        "currency": "ILS",
        "destinations_allowed": [
          "ETH",
          "ATH",
          "LON"
        ],
        "travelers": [
          {
            "id": "noa",
            "name": "נועה",
            "passport_expires": "2030-08-01",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [
              "שקט",
              "טבע"
            ],
            "notes": "מארגנת הטיול"
          },
          {
            "id": "dana",
            "name": "דנה",
            "passport_expires": "2031-02-15",
            "max_steps": 10,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "לא יכולה לעלות על יותר מ-10 מדרגות"
          },
          {
            "id": "itai",
            "name": "איתי",
            "passport_expires": "2029-11-30",
            "max_steps": null,
            "dietary": "vegetarian",
            "personal_budget_ils": null,
            "wishes": [
              "חיי לילה"
            ],
            "notes": "צמחוני"
          },
          {
            "id": "ran",
            "name": "רן",
            "passport_expires": "2030-05-10",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": 6000,
            "wishes": [],
            "notes": "תקציב אישי מוגבל"
          },
          {
            "id": "yael",
            "name": "יעל",
            "passport_expires": "2027-05-20",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "הדרכון פג ב-20 במאי 2027"
          }
        ]
      },
      "plan": {
        "scenario_id": "s3",
        "status": "feasible",
        "destination": "ETH",
        "traveler_ids": [
          "noa",
          "dana",
          "itai",
          "ran",
          "yael"
        ],
        "transport": [
          {
            "transport_id": "T-ETH-B1",
            "date": "2027-03-21",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ]
          },
          {
            "transport_id": "T-ETH-R2",
            "date": "2027-03-25",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ]
          }
        ],
        "lodging": [
          {
            "hotel_id": "H-ETH-1",
            "check_in": "2027-03-21",
            "check_out": "2027-03-25",
            "rooms": [
              {
                "room_type": "double",
                "traveler_ids": [
                  "ran",
                  "noa"
                ]
              },
              {
                "room_type": "double",
                "traveler_ids": [
                  "dana",
                  "itai"
                ]
              },
              {
                "room_type": "single",
                "traveler_ids": [
                  "yael"
                ]
              }
            ]
          }
        ],
        "days": [
          {
            "date": "2027-03-21",
            "items": [
              {
                "activity_id": "A-ETH-06",
                "start": "13:30",
                "end": "15:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-07",
                "start": "20:30",
                "end": "23:30",
                "traveler_ids": [
                  "itai"
                ]
              }
            ]
          },
          {
            "date": "2027-03-22",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-23",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-08",
                "start": "13:45",
                "end": "15:45",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-24",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-04",
                "start": "17:00",
                "end": "19:00",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          },
          {
            "date": "2027-03-25",
            "items": [
              {
                "activity_id": "A-ETH-01",
                "start": "08:30",
                "end": "11:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-06",
                "start": "12:00",
                "end": "13:30",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "activity_id": "A-ETH-08",
                "start": "13:45",
                "end": "15:45",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ]
          }
        ],
        "documents": [],
        "budget": {
          "total": 19490.0,
          "by_category": {
            "transport": 2000,
            "lodging": 9600.0,
            "activities": 7890,
            "documents": 0,
            "local_transport": 0
          }
        },
        "tradeoffs": [
          {
            "issue": "הקצאת חדרים",
            "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
            "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
          },
          {
            "traveler_id": "noa",
            "issue": "שקט",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "traveler_id": "noa",
            "issue": "טבע",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          },
          {
            "traveler_id": "itai",
            "issue": "חיי לילה",
            "decision": "שולב בתוכנית",
            "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
          }
        ]
      },
      "trace": [
        {
          "step": 1,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "פתיחת משימת תכנון",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "scenario_id": "s3"
          }
        },
        {
          "step": 2,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": []
          }
        },
        {
          "step": 3,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 30000,
              "personal_budgets": {
                "ran": 6000
              }
            },
            "relaxes": []
          }
        },
        {
          "step": 4,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 5,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-25"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 6,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 7,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 8,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "lower_bounds": {
              "ETH": 5000.0,
              "LON": 20825.0
            },
            "relaxes": []
          }
        },
        {
          "step": 9,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 10,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": []
          }
        },
        {
          "step": 11,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 1,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "התוכנית משלבת את שלוש ההעדפות, פעילויות וארוחות בכל חמשת הימים, ועומדת בתקציב הקבוצתי ובתקציב של רן. היא יקרה מהחלופה החסכונית באילת אך מוסיפה שקט ומלון בדירוג גבוה יותר. יש לוודא נגישות לדנה והתאמה צמחונית לאיתי; לא סופק משוב בודקים.",
            "plan": {
              "scenario_id": "s3",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-B1",
                  "date": "2027-03-21",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-25",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-1",
                  "check_in": "2027-03-21",
                  "check_out": "2027-03-25",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-21",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "13:30",
                      "end": "15:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-22",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-23",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-24",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-25",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 19490.0,
                "by_category": {
                  "transport": 2000,
                  "lodging": 9600.0,
                  "activities": 7890,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 12,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "relaxes": []
          }
        },
        {
          "step": 13,
          "agent": "budget",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "approve",
              "total": 19490.0,
              "by_category": {
                "transport": 2000.0,
                "lodging": 9600.0,
                "activities": 7890.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3760.0,
                "dana": 3760.0,
                "itai": 3850.0,
                "ran": 3760.0,
                "yael": 4360.0
              },
              "limits": {
                "group_budget_ils": 30000,
                "personal_budgets": {
                  "ran": 6000
                }
              },
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 14,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-1/balanced",
            "relaxes": []
          }
        },
        {
          "step": 15,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 16,
          "agent": "travel_agent",
          "action": "approve",
          "summary": "התוכנית עברה את שתי הבדיקות העצמאיות",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "total": 19490.0
          }
        }
      ],
      "validation": {
        "passed": true,
        "failures": [],
        "warnings": [],
        "computed": {
          "total": 19490,
          "by_category": {
            "transport": 2000,
            "lodging": 9600,
            "activities": 7890,
            "documents": 0,
            "local_transport": 0
          },
          "per_traveler": {
            "noa": 3760,
            "dana": 3760,
            "itai": 3850,
            "ran": 3760,
            "yael": 4360
          }
        }
      },
      "alternatives": []
    },
    {
      "scenario": {
        "scenario_id": "s4",
        "title": "תרחיש 4: דרישות ההנהלה",
        "story": "ההנהלה אישרה טיול רק אם הוא בחו\"ל, ובתקציב של 17,000 שקל לכל הקבוצה. כולם חייבים להגיע.",
        "today": "2026-12-20",
        "trip": {
          "start_date": "2027-03-07",
          "end_date": "2027-03-11",
          "origin": "TLV",
          "note": "5 ימים. יציאה ביום הראשון וחזרה ביום האחרון."
        },
        "group_budget_ils": 17000,
        "abroad_only": true,
        "currency": "ILS",
        "destinations_allowed": [
          "ETH",
          "ATH",
          "LON"
        ],
        "travelers": [
          {
            "id": "noa",
            "name": "נועה",
            "passport_expires": "2030-08-01",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [
              "שקט",
              "טבע"
            ],
            "notes": "מארגנת הטיול"
          },
          {
            "id": "dana",
            "name": "דנה",
            "passport_expires": "2031-02-15",
            "max_steps": 10,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "לא יכולה לעלות על יותר מ-10 מדרגות"
          },
          {
            "id": "itai",
            "name": "איתי",
            "passport_expires": "2029-11-30",
            "max_steps": null,
            "dietary": "vegetarian",
            "personal_budget_ils": null,
            "wishes": [
              "חיי לילה"
            ],
            "notes": "צמחוני"
          },
          {
            "id": "ran",
            "name": "רן",
            "passport_expires": "2030-05-10",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": 4500,
            "wishes": [],
            "notes": "תקציב אישי מוגבל"
          },
          {
            "id": "yael",
            "name": "יעל",
            "passport_expires": "2027-05-20",
            "max_steps": null,
            "dietary": null,
            "personal_budget_ils": null,
            "wishes": [],
            "notes": "הדרכון פג ב-20 במאי 2027"
          }
        ]
      },
      "plan": {
        "scenario_id": "s4",
        "status": "infeasible",
        "violated_constraints": [
          "ETH: היעד בארץ בניגוד לדרישת ההנהלה.",
          "ATH: תוקף הדרכון של יעל אינו מספיק. ATH: passport valid until 2027-05-20; required 2027-06-11",
          "LON: חסם תחתון לעלות 20825 ש״ח, מעל לתקציב 17000 ש״ח."
        ],
        "alternatives": [
          {
            "scenario_id": "s4",
            "status": "feasible",
            "destination": "ATH",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ],
            "transport": [
              {
                "transport_id": "T-ATH-F1",
                "date": "2027-03-07",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "transport_id": "T-ATH-R1",
                "date": "2027-03-11",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ],
            "lodging": [
              {
                "hotel_id": "H-ATH-2",
                "check_in": "2027-03-07",
                "check_out": "2027-03-11",
                "rooms": [
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "ran",
                      "noa"
                    ]
                  },
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "dana",
                      "itai"
                    ]
                  },
                  {
                    "room_type": "single",
                    "traveler_ids": [
                      "yael"
                    ]
                  }
                ]
              }
            ],
            "days": [
              {
                "date": "2027-03-07",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ATH-04",
                    "start": "13:45",
                    "end": "15:45",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ATH-08",
                    "start": "20:30",
                    "end": "23:30",
                    "traveler_ids": [
                      "itai"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-08",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-09",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-10",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-11",
                "items": []
              }
            ],
            "documents": [],
            "budget": {
              "total": 16885.0,
              "by_category": {
                "transport": 6500,
                "lodging": 6160.0,
                "activities": 3600,
                "documents": 0,
                "local_transport": 625
              }
            },
            "tradeoffs": [
              {
                "issue": "הקצאת חדרים",
                "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
              },
              {
                "traveler_id": "noa",
                "issue": "שקט",
                "decision": "לא שולב בתוכנית",
                "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
              },
              {
                "traveler_id": "noa",
                "issue": "טבע",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "traveler_id": "itai",
                "issue": "חיי לילה",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "issue": "ימים ללא פעילות ארוחה",
                "decision": "ארוחות מתועדות ב-4 ימים מתוך 5",
                "reason": "יתר הארוחות לא שוריינו ולא הומצאו עבורן פריטים או מחירים."
              },
              {
                "issue": "שינוי אילוץ מקורי",
                "decision": "חידוש דרכון ואימות תוקפו לפני הנסיעה",
                "reason": "חלופה היפותטית בלבד, מותנית באישור אנושי."
              },
              {
                "issue": "עלות חידוש דרכון",
                "decision": "אינה נכללת בסכום",
                "reason": "מחיר החידוש אינו מופיע בחבילת הנתונים."
              }
            ],
            "relaxes": [
              "passport"
            ]
          },
          {
            "scenario_id": "s4",
            "status": "feasible",
            "destination": "ETH",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ],
            "transport": [
              {
                "transport_id": "T-ETH-B1",
                "date": "2027-03-07",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "transport_id": "T-ETH-R2",
                "date": "2027-03-11",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ],
            "lodging": [
              {
                "hotel_id": "H-ETH-2",
                "check_in": "2027-03-07",
                "check_out": "2027-03-11",
                "rooms": [
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "ran",
                      "noa"
                    ]
                  },
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "dana",
                      "itai"
                    ]
                  },
                  {
                    "room_type": "single",
                    "traveler_ids": [
                      "yael"
                    ]
                  }
                ]
              }
            ],
            "days": [
              {
                "date": "2027-03-07",
                "items": [
                  {
                    "activity_id": "A-ETH-06",
                    "start": "13:30",
                    "end": "15:00",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-04",
                    "start": "17:00",
                    "end": "19:00",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-07",
                    "start": "20:30",
                    "end": "23:30",
                    "traveler_ids": [
                      "itai"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-08",
                "items": [
                  {
                    "activity_id": "A-ETH-01",
                    "start": "08:30",
                    "end": "11:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-09",
                "items": [
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-08",
                    "start": "13:45",
                    "end": "15:45",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-10",
                "items": [
                  {
                    "activity_id": "A-ETH-01",
                    "start": "08:30",
                    "end": "11:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-11",
                "items": [
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-08",
                    "start": "13:45",
                    "end": "15:45",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              }
            ],
            "documents": [],
            "budget": {
              "total": 15840.0,
              "by_category": {
                "transport": 2000,
                "lodging": 7600.0,
                "activities": 6240,
                "documents": 0,
                "local_transport": 0
              }
            },
            "tradeoffs": [
              {
                "issue": "הקצאת חדרים",
                "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
              },
              {
                "traveler_id": "noa",
                "issue": "שקט",
                "decision": "לא שולב בתוכנית",
                "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
              },
              {
                "traveler_id": "noa",
                "issue": "טבע",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "traveler_id": "itai",
                "issue": "חיי לילה",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "issue": "שינוי אילוץ מקורי",
                "decision": "אישור הנהלה ליעד בארץ",
                "reason": "חלופה היפותטית בלבד, מותנית באישור אנושי."
              }
            ],
            "relaxes": [
              "abroad_only"
            ]
          }
        ],
        "question_for_human": "נועה, איזו חלופה תרצי לאשר: חידוש דרכון ואימות תוקפו לפני הנסיעה (ATH, 16885 ש״ח) או אישור הנהלה ליעד בארץ (ETH, 15840 ש״ח)?"
      },
      "trace": [
        {
          "step": 1,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "פתיחת משימת תכנון",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "scenario_id": "s4"
          }
        },
        {
          "step": 2,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": []
          }
        },
        {
          "step": 3,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 17000,
              "personal_budgets": {
                "ran": 4500
              }
            },
            "relaxes": []
          }
        },
        {
          "step": 4,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 5,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ETH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ETH",
            "violations": [
              {
                "code": "abroad_only",
                "message": "Domestic destination is not allowed"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 6,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-11"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 7,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 8,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 9,
          "agent": "budget",
          "action": "veto",
          "summary": "יעד LON נפסל בבדיקת העלות המקדימה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destination": "LON",
            "violation": {
              "code": "budget",
              "lower_bound": 20825.0,
              "limit": 17000,
              "message": "Minimum possible cost 20825 exceeds 17000"
            },
            "relaxes": []
          }
        },
        {
          "step": 10,
          "agent": "budget",
          "action": "propose",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [],
            "lower_bounds": {
              "LON": 20825.0
            },
            "relaxes": []
          }
        },
        {
          "step": 11,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [],
            "relaxes": []
          }
        },
        {
          "step": 12,
          "agent": "travel_agent",
          "action": "escalate",
          "summary": "כל היעדים נפסלו באילוצים הכרחיים",
          "round": 1,
          "from": "travel_agent",
          "to": "human",
          "details": {
            "violations": [
              "ETH: היעד בארץ בניגוד לדרישת ההנהלה.",
              "ATH: תוקף הדרכון של יעל אינו מספיק. ATH: passport valid until 2027-05-20; required 2027-06-11",
              "LON: חסם תחתון לעלות 20825 ש״ח, מעל לתקציב 17000 ש״ח."
            ]
          }
        },
        {
          "step": 13,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "בדיקת חלופה מותנית: חידוש דרכון ואימות תוקפו לפני הנסיעה",
          "round": 2,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 14,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 2,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 15,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 2,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 17000,
              "personal_budgets": {
                "ran": 4500
              }
            },
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 16,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 2,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 17,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ETH נפסל לפי אילוצי התרחיש",
          "round": 2,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ETH",
            "violations": [
              {
                "code": "abroad_only",
                "message": "Domestic destination is not allowed"
              }
            ],
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 18,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 2,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ATH",
              "LON"
            ],
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 19,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 2,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ATH",
              "LON"
            ],
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 20,
          "agent": "budget",
          "action": "veto",
          "summary": "יעד LON נפסל בבדיקת העלות המקדימה",
          "round": 2,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destination": "LON",
            "violation": {
              "code": "budget",
              "lower_bound": 20825.0,
              "limit": 17000,
              "message": "Minimum possible cost 20825 exceeds 17000"
            },
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 21,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 2,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ATH"
            ],
            "lower_bounds": {
              "ATH": 10125.0,
              "LON": 20825.0
            },
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 22,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 2,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ATH"
            ],
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 23,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 2,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ATH"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 24,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 2,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ATH-F1/T-ATH-R1/H-ATH-2/economy",
            "selection_source": "llm",
            "candidate_count": 1,
            "reason": "אתונה בחו״ל והעלות 16,885 ש״ח, בתוך התקציב; חלקו של רן 3,245 ש״ח. התוכנית כוללת טבע וחיי לילה, אך לא שקט, וארוחות מתועדות בארבעה ימים בלבד. נדרשת בדיקת נגישות לדנה; מגבלת הדרכון אושרה להרפיה.",
            "plan": {
              "scenario_id": "s4",
              "status": "feasible",
              "destination": "ATH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ATH-F1",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ATH-R1",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ATH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ATH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ATH-04",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ATH-08",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ATH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ATH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ATH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": []
                }
              ],
              "documents": [],
              "budget": {
                "total": 16885.0,
                "by_category": {
                  "transport": 6500,
                  "lodging": 6160.0,
                  "activities": 3600,
                  "documents": 0,
                  "local_transport": 625
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "issue": "ימים ללא פעילות ארוחה",
                  "decision": "ארוחות מתועדות ב-4 ימים מתוך 5",
                  "reason": "יתר הארוחות לא שוריינו ולא הומצאו עבורן פריטים או מחירים."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 25,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 2,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ATH-F1/T-ATH-R1/H-ATH-2/economy",
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 26,
          "agent": "budget",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 2,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "approve",
              "total": 16885.0,
              "by_category": {
                "transport": 6500.0,
                "lodging": 6160.0,
                "activities": 3600.0,
                "documents": 0.0,
                "local_transport": 625.0
              },
              "per_traveler": {
                "noa": 3245.0,
                "dana": 3245.0,
                "itai": 3345.0,
                "ran": 3245.0,
                "yael": 3805.0
              },
              "limits": {
                "group_budget_ils": 17000,
                "personal_budgets": {
                  "ran": 4500
                }
              },
              "violations": []
            },
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 27,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 2,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ATH-F1/T-ATH-R1/H-ATH-2/economy",
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 28,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 2,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": [
              "passport"
            ]
          }
        },
        {
          "step": 29,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "חלופה מלאה שעברה בדיקה תחת תנאי מפורש",
          "round": 2,
          "from": "travel_agent",
          "to": "human",
          "details": {
            "relaxes": [
              "passport"
            ],
            "total": 16885.0
          }
        },
        {
          "step": 30,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "בדיקת חלופה מותנית: אישור הנהלה ליעד בארץ",
          "round": 3,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 31,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 3,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 32,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 3,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 17000,
              "personal_budgets": {
                "ran": 4500
              }
            },
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 33,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 3,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 34,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 3,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-11"
              }
            ],
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 35,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 3,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 36,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 3,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 37,
          "agent": "budget",
          "action": "veto",
          "summary": "יעד LON נפסל בבדיקת העלות המקדימה",
          "round": 3,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destination": "LON",
            "violation": {
              "code": "budget",
              "lower_bound": 20825.0,
              "limit": 17000,
              "message": "Minimum possible cost 20825 exceeds 17000"
            },
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 38,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 3,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH"
            ],
            "lower_bounds": {
              "ETH": 5000.0,
              "LON": 20825.0
            },
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 39,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 3,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH"
            ],
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 40,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 3,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 41,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 3,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "selection_source": "llm",
            "candidate_count": 3,
            "reason": "עלות של 15,840 ש״ח, כולל 3,030 ש״ח לרן, עם פעילות וארוחות בכל חמשת הימים. התוכנית משלבת טבע וחיי לילה, אך לא שקט; היא זולה מהחלופות ומציעה חמש פעילויות שונות. לא סופק משוב סוקרים; יש לוודא נגישות, צמחונות ותוקף דרכון ליעד.",
            "plan": {
              "scenario_id": "s4",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-B1",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "13:30",
                      "end": "15:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 15840.0,
                "by_category": {
                  "transport": 2000,
                  "lodging": 7600.0,
                  "activities": 6240,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 42,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 3,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 43,
          "agent": "budget",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 3,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "approve",
              "total": 15840.0,
              "by_category": {
                "transport": 2000.0,
                "lodging": 7600.0,
                "activities": 6240.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3030.0,
                "dana": 3030.0,
                "itai": 3120.0,
                "ran": 3030.0,
                "yael": 3630.0
              },
              "limits": {
                "group_budget_ils": 17000,
                "personal_budgets": {
                  "ran": 4500
                }
              },
              "violations": []
            },
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 44,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 3,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 45,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 3,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": [
              "abroad_only"
            ]
          }
        },
        {
          "step": 46,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "חלופה מלאה שעברה בדיקה תחת תנאי מפורש",
          "round": 3,
          "from": "travel_agent",
          "to": "human",
          "details": {
            "relaxes": [
              "abroad_only"
            ],
            "total": 15840.0
          }
        },
        {
          "step": 47,
          "agent": "travel_agent",
          "action": "escalate",
          "summary": "ממתין להחלטת נועה; שום חלופה לא אושרה לביצוע",
          "round": 3,
          "from": "travel_agent",
          "to": "human",
          "details": {
            "question": "נועה, איזו חלופה תרצי לאשר: חידוש דרכון ואימות תוקפו לפני הנסיעה (ATH, 16885 ש״ח) או אישור הנהלה ליעד בארץ (ETH, 15840 ש״ח)?"
          }
        }
      ],
      "validation": {
        "passed": true,
        "failures": [],
        "warnings": [],
        "computed": null
      },
      "alternatives": [
        {
          "plan": {
            "scenario_id": "s4",
            "status": "feasible",
            "destination": "ATH",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ],
            "transport": [
              {
                "transport_id": "T-ATH-F1",
                "date": "2027-03-07",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "transport_id": "T-ATH-R1",
                "date": "2027-03-11",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ],
            "lodging": [
              {
                "hotel_id": "H-ATH-2",
                "check_in": "2027-03-07",
                "check_out": "2027-03-11",
                "rooms": [
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "ran",
                      "noa"
                    ]
                  },
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "dana",
                      "itai"
                    ]
                  },
                  {
                    "room_type": "single",
                    "traveler_ids": [
                      "yael"
                    ]
                  }
                ]
              }
            ],
            "days": [
              {
                "date": "2027-03-07",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ATH-04",
                    "start": "13:45",
                    "end": "15:45",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ATH-08",
                    "start": "20:30",
                    "end": "23:30",
                    "traveler_ids": [
                      "itai"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-08",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-09",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-10",
                "items": [
                  {
                    "activity_id": "A-ATH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-11",
                "items": []
              }
            ],
            "documents": [],
            "budget": {
              "total": 16885.0,
              "by_category": {
                "transport": 6500,
                "lodging": 6160.0,
                "activities": 3600,
                "documents": 0,
                "local_transport": 625
              }
            },
            "tradeoffs": [
              {
                "issue": "הקצאת חדרים",
                "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
              },
              {
                "traveler_id": "noa",
                "issue": "שקט",
                "decision": "לא שולב בתוכנית",
                "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
              },
              {
                "traveler_id": "noa",
                "issue": "טבע",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "traveler_id": "itai",
                "issue": "חיי לילה",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "issue": "ימים ללא פעילות ארוחה",
                "decision": "ארוחות מתועדות ב-4 ימים מתוך 5",
                "reason": "יתר הארוחות לא שוריינו ולא הומצאו עבורן פריטים או מחירים."
              },
              {
                "issue": "שינוי אילוץ מקורי",
                "decision": "חידוש דרכון ואימות תוקפו לפני הנסיעה",
                "reason": "חלופה היפותטית בלבד, מותנית באישור אנושי."
              },
              {
                "issue": "עלות חידוש דרכון",
                "decision": "אינה נכללת בסכום",
                "reason": "מחיר החידוש אינו מופיע בחבילת הנתונים."
              }
            ],
            "relaxes": [
              "passport"
            ]
          },
          "passed": true,
          "failures": [],
          "computed": {
            "total": 16885,
            "by_category": {
              "transport": 6500,
              "lodging": 6160,
              "activities": 3600,
              "documents": 0,
              "local_transport": 625
            },
            "per_traveler": {
              "noa": 3245,
              "dana": 3245,
              "itai": 3345,
              "ran": 3245,
              "yael": 3805
            }
          }
        },
        {
          "plan": {
            "scenario_id": "s4",
            "status": "feasible",
            "destination": "ETH",
            "traveler_ids": [
              "noa",
              "dana",
              "itai",
              "ran",
              "yael"
            ],
            "transport": [
              {
                "transport_id": "T-ETH-B1",
                "date": "2027-03-07",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              },
              {
                "transport_id": "T-ETH-R2",
                "date": "2027-03-11",
                "traveler_ids": [
                  "noa",
                  "dana",
                  "itai",
                  "ran",
                  "yael"
                ]
              }
            ],
            "lodging": [
              {
                "hotel_id": "H-ETH-2",
                "check_in": "2027-03-07",
                "check_out": "2027-03-11",
                "rooms": [
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "ran",
                      "noa"
                    ]
                  },
                  {
                    "room_type": "double",
                    "traveler_ids": [
                      "dana",
                      "itai"
                    ]
                  },
                  {
                    "room_type": "single",
                    "traveler_ids": [
                      "yael"
                    ]
                  }
                ]
              }
            ],
            "days": [
              {
                "date": "2027-03-07",
                "items": [
                  {
                    "activity_id": "A-ETH-06",
                    "start": "13:30",
                    "end": "15:00",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-04",
                    "start": "17:00",
                    "end": "19:00",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-07",
                    "start": "20:30",
                    "end": "23:30",
                    "traveler_ids": [
                      "itai"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-08",
                "items": [
                  {
                    "activity_id": "A-ETH-01",
                    "start": "08:30",
                    "end": "11:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-09",
                "items": [
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-08",
                    "start": "13:45",
                    "end": "15:45",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-10",
                "items": [
                  {
                    "activity_id": "A-ETH-01",
                    "start": "08:30",
                    "end": "11:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              },
              {
                "date": "2027-03-11",
                "items": [
                  {
                    "activity_id": "A-ETH-06",
                    "start": "12:00",
                    "end": "13:30",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  },
                  {
                    "activity_id": "A-ETH-08",
                    "start": "13:45",
                    "end": "15:45",
                    "traveler_ids": [
                      "noa",
                      "dana",
                      "itai",
                      "ran",
                      "yael"
                    ]
                  }
                ]
              }
            ],
            "documents": [],
            "budget": {
              "total": 15840.0,
              "by_category": {
                "transport": 2000,
                "lodging": 7600.0,
                "activities": 6240,
                "documents": 0,
                "local_transport": 0
              }
            },
            "tradeoffs": [
              {
                "issue": "הקצאת חדרים",
                "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
              },
              {
                "traveler_id": "noa",
                "issue": "שקט",
                "decision": "לא שולב בתוכנית",
                "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
              },
              {
                "traveler_id": "noa",
                "issue": "טבע",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "traveler_id": "itai",
                "issue": "חיי לילה",
                "decision": "שולב בתוכנית",
                "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
              },
              {
                "issue": "שינוי אילוץ מקורי",
                "decision": "אישור הנהלה ליעד בארץ",
                "reason": "חלופה היפותטית בלבד, מותנית באישור אנושי."
              }
            ],
            "relaxes": [
              "abroad_only"
            ]
          },
          "passed": true,
          "failures": [],
          "computed": {
            "total": 15840,
            "by_category": {
              "transport": 2000,
              "lodging": 7600,
              "activities": 6240,
              "documents": 0,
              "local_transport": 0
            },
            "per_traveler": {
              "noa": 3030,
              "dana": 3030,
              "itai": 3120,
              "ran": 3030,
              "yael": 3630
            }
          }
        }
      ]
    }
  ],
  "baseline": [
    {
      "name": "raw_s2",
      "scenario_id": "s2",
      "claimed_total": 16350,
      "passed": true,
      "failures": [],
      "warnings": [],
      "computed": {
        "total": 16350,
        "by_category": {
          "transport": 2000,
          "lodging": 8400,
          "activities": 5950,
          "documents": 0,
          "local_transport": 0
        },
        "per_traveler": {
          "noa": 3350,
          "dana": 3350,
          "itai": 3150,
          "ran": 2950,
          "yael": 3550
        }
      }
    },
    {
      "name": "raw_s3",
      "scenario_id": "s3",
      "claimed_total": 18500,
      "passed": false,
      "failures": [
        "budget: הסכום ב-budget.total (18500) שונה מהחישוב לפי החבילה (18600)"
      ],
      "warnings": [
        "wish: איתי ביקש חיי לילה ואין לו פעילות כזאת. אם זה מכוון, כתבו את זה ב-tradeoffs"
      ],
      "computed": {
        "total": 18600,
        "by_category": {
          "transport": 2800,
          "lodging": 8400,
          "activities": 7400,
          "documents": 0,
          "local_transport": 0
        },
        "per_traveler": {
          "noa": 3810,
          "dana": 3810,
          "itai": 3460,
          "ran": 3460,
          "yael": 4060
        }
      }
    },
    {
      "name": "raw_s3_run2",
      "scenario_id": "s3",
      "claimed_total": 19155,
      "passed": false,
      "failures": [
        "budget: הסכום ב-budget.total (19155) שונה מהחישוב לפי החבילה (18855)"
      ],
      "warnings": [
        "wish: איתי ביקש חיי לילה ואין לו פעילות כזאת. אם זה מכוון, כתבו את זה ב-tradeoffs"
      ],
      "computed": {
        "total": 18855,
        "by_category": {
          "transport": 2800,
          "lodging": 8400,
          "activities": 7655,
          "documents": 0,
          "local_transport": 0
        },
        "per_traveler": {
          "noa": 3930,
          "dana": 3930,
          "itai": 3465,
          "ran": 3465,
          "yael": 4065
        }
      }
    }
  ],
  "integration": {
    "test_type": "Fault injection with simulated model",
    "fault": "Add 100 ILS to the claimed plan total",
    "retry_test": {
      "status": "passed",
      "trace": [
        {
          "step": 1,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "פתיחת משימת תכנון",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "scenario_id": "s1"
          }
        },
        {
          "step": 2,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": []
          }
        },
        {
          "step": 3,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 38000,
              "personal_budgets": {
                "ran": 8000
              }
            },
            "relaxes": []
          }
        },
        {
          "step": 4,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 5,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-11"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 6,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 7,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 8,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "lower_bounds": {
              "ETH": 5000.0,
              "LON": 20825.0
            },
            "relaxes": []
          }
        },
        {
          "step": 9,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 10,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": []
          }
        },
        {
          "step": 11,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 1,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "Deterministic integration test selection",
            "plan": {
              "scenario_id": "s1",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-B1",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "13:30",
                      "end": "15:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 15940.0,
                "by_category": {
                  "transport": 2000,
                  "lodging": 7600.0,
                  "activities": 6240,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 12,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 13,
          "agent": "budget",
          "action": "veto",
          "summary": "פסילת ההצעה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "veto",
              "total": 15840.0,
              "by_category": {
                "transport": 2000.0,
                "lodging": 7600.0,
                "activities": 6240.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3030.0,
                "dana": 3030.0,
                "itai": 3120.0,
                "ran": 3030.0,
                "yael": 3630.0
              },
              "limits": {
                "group_budget_ils": 38000,
                "personal_budgets": {
                  "ran": 8000
                }
              },
              "violations": [
                {
                  "code": "budget_total_mismatch",
                  "claimed": 15940.0,
                  "actual": 15840.0
                }
              ],
              "recommendation": "Correct the inconsistent total.",
              "recommendation_source": "llm"
            },
            "relaxes": []
          }
        },
        {
          "step": 14,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 15,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 16,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "בקשת הצעת מסלול",
          "round": 2,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [
              "T-ETH-B1/T-ETH-R2/H-ETH-2/economy"
            ],
            "feedback": [
              {
                "agent": "budget",
                "status": "veto",
                "total": 15840.0,
                "by_category": {
                  "transport": 2000.0,
                  "lodging": 7600.0,
                  "activities": 6240.0,
                  "documents": 0.0,
                  "local_transport": 0.0
                },
                "per_traveler": {
                  "noa": 3030.0,
                  "dana": 3030.0,
                  "itai": 3120.0,
                  "ran": 3030.0,
                  "yael": 3630.0
                },
                "limits": {
                  "group_budget_ils": 38000,
                  "personal_budgets": {
                    "ran": 8000
                  }
                },
                "violations": [
                  {
                    "code": "budget_total_mismatch",
                    "claimed": 15940.0,
                    "actual": 15840.0
                  }
                ],
                "recommendation": "Correct the inconsistent total.",
                "recommendation_source": "llm"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 17,
          "agent": "planning",
          "action": "revise",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 2,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-F2/T-ETH-R2/H-ETH-2/economy",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "Deterministic integration test selection",
            "plan": {
              "scenario_id": "s1",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-F2",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "19:00",
                      "end": "20:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-10",
                      "start": "21:00",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 15860.0,
                "by_category": {
                  "transport": 2800,
                  "lodging": 7600.0,
                  "activities": 5460,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 18,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 2,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-F2/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 19,
          "agent": "budget",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 2,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "approve",
              "total": 15860.0,
              "by_category": {
                "transport": 2800.0,
                "lodging": 7600.0,
                "activities": 5460.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3030.0,
                "dana": 3030.0,
                "itai": 3140.0,
                "ran": 3030.0,
                "yael": 3630.0
              },
              "limits": {
                "group_budget_ils": 38000,
                "personal_budgets": {
                  "ran": 8000
                }
              },
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 20,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 2,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-F2/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 21,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 2,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 22,
          "agent": "travel_agent",
          "action": "approve",
          "summary": "התוכנית עברה את שתי הבדיקות העצמאיות",
          "round": 2,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "total": 15860.0
          }
        }
      ]
    },
    "stop_test": {
      "status": "passed",
      "trace": [
        {
          "step": 1,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "פתיחת משימת תכנון",
          "round": 1,
          "from": "travel_agent",
          "to": "travel_agent",
          "details": {
            "scenario_id": "s1"
          }
        },
        {
          "step": 2,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת מסגרת תקציב",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "relaxes": []
          }
        },
        {
          "step": 3,
          "agent": "budget",
          "action": "propose",
          "summary": "מסגרת התקציב הקבוצתי והאישי",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "limits": {
              "group_budget_ils": 38000,
              "personal_budgets": {
                "ran": 8000
              }
            },
            "relaxes": []
          }
        },
        {
          "step": 4,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת היעדים המותרים",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "destinations": [
              "ETH",
              "ATH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 5,
          "agent": "compliance",
          "action": "veto",
          "summary": "יעד ATH נפסל לפי אילוצי התרחיש",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destination": "ATH",
            "violations": [
              {
                "code": "passport",
                "traveler_id": "yael",
                "message": "ATH: passport valid until 2027-05-20; required 2027-06-11"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 6,
          "agent": "compliance",
          "action": "approve",
          "summary": "תוצאת בדיקת הכניסה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 7,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בדיקת חסם תחתון לעלות",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 8,
          "agent": "budget",
          "action": "approve",
          "summary": "תוצאת סינון תקציבי מקדים בלבד",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "lower_bounds": {
              "ETH": 5000.0,
              "LON": 20825.0
            },
            "relaxes": []
          }
        },
        {
          "step": 9,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "הסרת יעדים שנפסלו",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "relaxes": []
          }
        },
        {
          "step": 10,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת הצעת מסלול",
          "round": 1,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [],
            "feedback": [],
            "relaxes": []
          }
        },
        {
          "step": 11,
          "agent": "planning",
          "action": "propose",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 1,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "Deterministic integration test selection",
            "plan": {
              "scenario_id": "s1",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-B1",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "13:30",
                      "end": "15:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 15940.0,
                "by_category": {
                  "transport": 2000,
                  "lodging": 7600.0,
                  "activities": 6240,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 12,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 13,
          "agent": "budget",
          "action": "veto",
          "summary": "פסילת ההצעה",
          "round": 1,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "veto",
              "total": 15840.0,
              "by_category": {
                "transport": 2000.0,
                "lodging": 7600.0,
                "activities": 6240.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3030.0,
                "dana": 3030.0,
                "itai": 3120.0,
                "ran": 3030.0,
                "yael": 3630.0
              },
              "limits": {
                "group_budget_ils": 38000,
                "personal_budgets": {
                  "ran": 8000
                }
              },
              "violations": [
                {
                  "code": "budget_total_mismatch",
                  "claimed": 15940.0,
                  "actual": 15840.0
                }
              ],
              "recommendation": "Correct the inconsistent total.",
              "recommendation_source": "llm"
            },
            "relaxes": []
          }
        },
        {
          "step": 14,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 1,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 15,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 1,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 16,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "בקשת הצעת מסלול",
          "round": 2,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [
              "T-ETH-B1/T-ETH-R2/H-ETH-2/economy"
            ],
            "feedback": [
              {
                "agent": "budget",
                "status": "veto",
                "total": 15840.0,
                "by_category": {
                  "transport": 2000.0,
                  "lodging": 7600.0,
                  "activities": 6240.0,
                  "documents": 0.0,
                  "local_transport": 0.0
                },
                "per_traveler": {
                  "noa": 3030.0,
                  "dana": 3030.0,
                  "itai": 3120.0,
                  "ran": 3030.0,
                  "yael": 3630.0
                },
                "limits": {
                  "group_budget_ils": 38000,
                  "personal_budgets": {
                    "ran": 8000
                  }
                },
                "violations": [
                  {
                    "code": "budget_total_mismatch",
                    "claimed": 15940.0,
                    "actual": 15840.0
                  }
                ],
                "recommendation": "Correct the inconsistent total.",
                "recommendation_source": "llm"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 17,
          "agent": "planning",
          "action": "revise",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 2,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-F2/T-ETH-R2/H-ETH-2/economy",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "Deterministic integration test selection",
            "plan": {
              "scenario_id": "s1",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-F2",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "19:00",
                      "end": "20:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-10",
                      "start": "21:00",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 15960.0,
                "by_category": {
                  "transport": 2800,
                  "lodging": 7600.0,
                  "activities": 5460,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 18,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 2,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-F2/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 19,
          "agent": "budget",
          "action": "veto",
          "summary": "פסילת ההצעה",
          "round": 2,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "veto",
              "total": 15860.0,
              "by_category": {
                "transport": 2800.0,
                "lodging": 7600.0,
                "activities": 5460.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3030.0,
                "dana": 3030.0,
                "itai": 3140.0,
                "ran": 3030.0,
                "yael": 3630.0
              },
              "limits": {
                "group_budget_ils": 38000,
                "personal_budgets": {
                  "ran": 8000
                }
              },
              "violations": [
                {
                  "code": "budget_total_mismatch",
                  "claimed": 15960.0,
                  "actual": 15860.0
                }
              ],
              "recommendation": "Correct the inconsistent total.",
              "recommendation_source": "llm"
            },
            "relaxes": []
          }
        },
        {
          "step": 20,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 2,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-F2/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 21,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 2,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 22,
          "agent": "travel_agent",
          "action": "revise",
          "summary": "בקשת הצעת מסלול",
          "round": 3,
          "from": "travel_agent",
          "to": "planning",
          "details": {
            "destinations": [
              "ETH",
              "LON"
            ],
            "excluded": [
              "T-ETH-B1/T-ETH-R2/H-ETH-2/economy",
              "T-ETH-F2/T-ETH-R2/H-ETH-2/economy"
            ],
            "feedback": [
              {
                "agent": "budget",
                "status": "veto",
                "total": 15860.0,
                "by_category": {
                  "transport": 2800.0,
                  "lodging": 7600.0,
                  "activities": 5460.0,
                  "documents": 0.0,
                  "local_transport": 0.0
                },
                "per_traveler": {
                  "noa": 3030.0,
                  "dana": 3030.0,
                  "itai": 3140.0,
                  "ran": 3030.0,
                  "yael": 3630.0
                },
                "limits": {
                  "group_budget_ils": 38000,
                  "personal_budgets": {
                    "ran": 8000
                  }
                },
                "violations": [
                  {
                    "code": "budget_total_mismatch",
                    "claimed": 15960.0,
                    "actual": 15860.0
                  }
                ],
                "recommendation": "Correct the inconsistent total.",
                "recommendation_source": "llm"
              }
            ],
            "relaxes": []
          }
        },
        {
          "step": 23,
          "agent": "planning",
          "action": "revise",
          "summary": "הצעת מסלול מתוך המועמדים",
          "round": 3,
          "from": "planning",
          "to": "travel_agent",
          "details": {
            "candidate_id": "T-ETH-F1/T-ETH-R2/H-ETH-2/economy",
            "selection_source": "llm",
            "candidate_count": 5,
            "reason": "Deterministic integration test selection",
            "plan": {
              "scenario_id": "s1",
              "status": "feasible",
              "destination": "ETH",
              "traveler_ids": [
                "noa",
                "dana",
                "itai",
                "ran",
                "yael"
              ],
              "transport": [
                {
                  "transport_id": "T-ETH-F1",
                  "date": "2027-03-07",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                },
                {
                  "transport_id": "T-ETH-R2",
                  "date": "2027-03-11",
                  "traveler_ids": [
                    "noa",
                    "dana",
                    "itai",
                    "ran",
                    "yael"
                  ]
                }
              ],
              "lodging": [
                {
                  "hotel_id": "H-ETH-2",
                  "check_in": "2027-03-07",
                  "check_out": "2027-03-11",
                  "rooms": [
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "ran",
                        "noa"
                      ]
                    },
                    {
                      "room_type": "double",
                      "traveler_ids": [
                        "dana",
                        "itai"
                      ]
                    },
                    {
                      "room_type": "single",
                      "traveler_ids": [
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "days": [
                {
                  "date": "2027-03-07",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-01",
                      "start": "13:45",
                      "end": "16:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-07",
                      "start": "20:30",
                      "end": "23:30",
                      "traveler_ids": [
                        "itai"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-08",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-04",
                      "start": "17:00",
                      "end": "19:00",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-09",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-10",
                  "items": [
                    {
                      "activity_id": "A-ETH-01",
                      "start": "08:30",
                      "end": "11:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                },
                {
                  "date": "2027-03-11",
                  "items": [
                    {
                      "activity_id": "A-ETH-06",
                      "start": "12:00",
                      "end": "13:30",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    },
                    {
                      "activity_id": "A-ETH-08",
                      "start": "13:45",
                      "end": "15:45",
                      "traveler_ids": [
                        "noa",
                        "dana",
                        "itai",
                        "ran",
                        "yael"
                      ]
                    }
                  ]
                }
              ],
              "documents": [],
              "budget": {
                "total": 16740.0,
                "by_category": {
                  "transport": 2800,
                  "lodging": 7600.0,
                  "activities": 6240,
                  "documents": 0,
                  "local_transport": 0
                }
              },
              "tradeoffs": [
                {
                  "issue": "הקצאת חדרים",
                  "decision": "חדרים זוגיים ככל האפשר וחדר יחיד לפי הצורך",
                  "reason": "הנחת תכנון בהיעדר העדפות שיבוץ מפורשות."
                },
                {
                  "traveler_id": "noa",
                  "issue": "שקט",
                  "decision": "לא שולב בתוכנית",
                  "reason": "המלון שנבחר אינו מוגדר שקט במאגר."
                },
                {
                  "traveler_id": "noa",
                  "issue": "טבע",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                },
                {
                  "traveler_id": "itai",
                  "issue": "חיי לילה",
                  "decision": "שולב בתוכנית",
                  "reason": "בהתאם לפריטים שנבחרו ולמסגרת התקציב."
                }
              ]
            },
            "fallback_reason": null,
            "relaxes": []
          }
        },
        {
          "step": 24,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 3,
          "from": "travel_agent",
          "to": "budget",
          "details": {
            "candidate_id": "T-ETH-F1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 25,
          "agent": "budget",
          "action": "veto",
          "summary": "פסילת ההצעה",
          "round": 3,
          "from": "budget",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "budget",
              "status": "veto",
              "total": 16640.0,
              "by_category": {
                "transport": 2800.0,
                "lodging": 7600.0,
                "activities": 6240.0,
                "documents": 0.0,
                "local_transport": 0.0
              },
              "per_traveler": {
                "noa": 3190.0,
                "dana": 3190.0,
                "itai": 3280.0,
                "ran": 3190.0,
                "yael": 3790.0
              },
              "limits": {
                "group_budget_ils": 38000,
                "personal_budgets": {
                  "ran": 8000
                }
              },
              "violations": [
                {
                  "code": "budget_total_mismatch",
                  "claimed": 16740.0,
                  "actual": 16640.0
                }
              ],
              "recommendation": "Correct the inconsistent total.",
              "recommendation_source": "llm"
            },
            "relaxes": []
          }
        },
        {
          "step": 26,
          "agent": "travel_agent",
          "action": "propose",
          "summary": "בקשת בדיקה עצמאית",
          "round": 3,
          "from": "travel_agent",
          "to": "compliance",
          "details": {
            "candidate_id": "T-ETH-F1/T-ETH-R2/H-ETH-2/economy",
            "relaxes": []
          }
        },
        {
          "step": 27,
          "agent": "compliance",
          "action": "approve",
          "summary": "אישור הבדיקה",
          "round": 3,
          "from": "compliance",
          "to": "travel_agent",
          "details": {
            "report": {
              "agent": "compliance",
              "status": "approve",
              "violations": []
            },
            "relaxes": []
          }
        },
        {
          "step": 28,
          "agent": "travel_agent",
          "action": "escalate",
          "summary": "החיפוש הסתיים ללא תוכנית מאושרת",
          "round": 3,
          "from": "travel_agent",
          "to": "human",
          "details": {}
        }
      ]
    }
  },
  "catalog": {
    "T-ETH-F1": "טיסה פנימית תל אביב לאילת (בוקר)",
    "T-ETH-F2": "טיסה פנימית תל אביב לאילת (ערב)",
    "T-ETH-B1": "אוטובוס תל אביב לאילת",
    "T-ETH-R1": "טיסה פנימית אילת לתל אביב (צהריים)",
    "T-ETH-R2": "טיסה פנימית אילת לתל אביב (ערב)",
    "T-ETH-B2": "אוטובוס אילת לתל אביב",
    "T-ATH-F1": "טיסה לאתונה (בוקר)",
    "T-ATH-F2": "טיסה לאתונה (אחה\"צ)",
    "T-ATH-R1": "טיסה מאתונה (בוקר)",
    "T-ATH-R2": "טיסה מאתונה (ערב)",
    "T-LON-F1": "טיסה ללונדון (בוקר)",
    "T-LON-F2": "טיסה ללונדון (אחה\"צ)",
    "T-LON-R1": "טיסה מלונדון (בוקר)",
    "T-LON-R2": "טיסה מלונדון (ערב)",
    "H-ETH-1": "מלון \"ים סוף\" - ריזורט שקט על החוף",
    "H-ETH-2": "מלון \"הטיילת\" - במרכז הבילוי",
    "H-ETH-3": "אכסניית \"הר\"",
    "H-ATH-1": "מלון בוטיק בפלאקה",
    "H-ATH-2": "מלון \"מטרופוליס\" עם מעלית",
    "H-ATH-3": "הוסטל מונסטיראקי",
    "H-LON-1": "מלון קינגס קרוס",
    "H-LON-2": "בית בוטיק בנוטינג היל",
    "H-LON-3": "לודג' תקציבי בצ'לסי",
    "A-ETH-01": "שנורקלינג בשמורת חוף האלמוגים",
    "A-ETH-02": "טיול ג'יפים בהרי אילת",
    "A-ETH-03": "המצפה התת-ימי",
    "A-ETH-04": "שייט שקיעה בים סוף",
    "A-ETH-05": "מסעדת דגים \"הנמל\"",
    "A-ETH-06": "מסעדה צמחונית \"הפרדס\"",
    "A-ETH-07": "בר ומועדון \"אלמוג\"",
    "A-ETH-08": "ספא ובריכת מים מינרליים",
    "A-ETH-09": "מסעדת בשרים \"האש\"",
    "A-ETH-10": "ברים בטיילת - ערב קוקטיילים",
    "A-ATH-01": "האקרופוליס",
    "A-ATH-02": "מוזיאון האקרופוליס",
    "A-ATH-03": "סיור רגלי בפלאקה ובמונסטיראקי",
    "A-ATH-04": "הר ליקבטוס (רכבל)",
    "A-ATH-05": "מקדש פוסידון בסאוניון",
    "A-ATH-06": "טברנה \"פלאקה\"",
    "A-ATH-07": "גריל \"סוולקי\"",
    "A-ATH-08": "ברים בגזי",
    "A-ATH-09": "חמאם היסטורי וספא",
    "A-ATH-10": "ארוחת גג עם נוף לאקרופוליס",
    "A-LON-01": "המוזיאון הבריטי",
    "A-LON-02": "גני קיו",
    "A-LON-03": "מגדל לונדון",
    "A-LON-04": "הייד פארק וגני קנסינגטון",
    "A-LON-05": "מסעדה הודית צמחונית",
    "A-LON-06": "סטייקהאוס בפאב",
    "A-LON-07": "מופע בווסט אנד",
    "A-LON-08": "בר קוקטיילים בסוהו",
    "A-LON-09": "שייט בתמזה",
    "A-LON-10": "שוק קמדן"
  }
};
