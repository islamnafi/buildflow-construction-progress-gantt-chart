const ganttTasks = [
  {
    "id": "1",
    "name": "Design & Planning",
    "start": "2026-06-01T00:00:00",
    "end": "2026-07-15T00:00:00",
    "color": "#3b82f6",
    "level": 1,
    "isParent": true
  },
  {
    "id": "1.1",
    "name": "Survey Work",
    "start": "2026-06-01T00:00:00",
    "end": "2026-06-23T00:00:00",
    "color": "#3b82f6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "1.1.1",
    "name": "Digital survey",
    "start": "2026-06-01T00:00:00",
    "end": "2026-06-07T14:24:00",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.1.2",
    "name": "Topographic survey",
    "start": "2026-06-07T14:24:00",
    "end": "2026-06-14T04:48:00",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.1.3",
    "name": "Corner point marking",
    "start": "2026-06-14T04:48:00",
    "end": "2026-06-18T14:24:00",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.1.4",
    "name": "Existing level measurement",
    "start": "2026-06-18T14:24:00",
    "end": "2026-06-23T00:00:00",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.2",
    "name": "Design Development",
    "start": "2026-06-23T00:00:00",
    "end": "2026-07-15T00:00:00",
    "color": "#3b82f6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "1.2.1",
    "name": "Architectural design",
    "start": "2026-06-23T00:00:00",
    "end": "2026-07-01T11:04:36",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.2.2",
    "name": "Structural design",
    "start": "2026-07-01T11:04:36",
    "end": "2026-07-08T05:32:18",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.2.3",
    "name": "Electrical design",
    "start": "2026-07-08T05:32:18",
    "end": "2026-07-11T14:46:09",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "1.2.4",
    "name": "Plumbing design",
    "start": "2026-07-11T14:46:09",
    "end": "2026-07-15T00:00:00",
    "color": "#3b82f6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2",
    "name": "Approval & Pre-Construction Formalities",
    "start": "2026-06-23T00:00:00",
    "end": "2026-08-20T00:00:00",
    "color": "#22c55e",
    "level": 1,
    "isParent": true
  },
  {
    "id": "2.1",
    "name": "Authority Approval",
    "start": "2026-06-23T00:00:00",
    "end": "2026-07-12T08:00:00",
    "color": "#22c55e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "2.1.1",
    "name": "Plan submission",
    "start": "2026-06-23T00:00:00",
    "end": "2026-06-23T13:51:02",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.1.2",
    "name": "Drawing approval",
    "start": "2026-06-23T13:51:02",
    "end": "2026-07-06T13:29:33",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.1.3",
    "name": "Construction permission",
    "start": "2026-07-06T13:29:33",
    "end": "2026-07-08T00:07:09",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.1.4",
    "name": "Utility related permissions",
    "start": "2026-07-08T00:07:09",
    "end": "2026-07-12T08:00:00",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.2",
    "name": "Budgeting & Scheduling",
    "start": "2026-07-12T08:00:00",
    "end": "2026-07-31T16:00:00",
    "color": "#22c55e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "2.2.1",
    "name": "BOQ preparation",
    "start": "2026-07-12T08:00:00",
    "end": "2026-07-17T20:34:17",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.2.2",
    "name": "Cost estimate",
    "start": "2026-07-17T20:34:17",
    "end": "2026-07-20T14:51:25",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.2.3",
    "name": "Material plan",
    "start": "2026-07-20T14:51:25",
    "end": "2026-07-23T09:08:34",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.2.4",
    "name": "Labour plan",
    "start": "2026-07-23T09:08:34",
    "end": "2026-07-26T03:25:42",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.2.5",
    "name": "Construction schedule",
    "start": "2026-07-26T03:25:42",
    "end": "2026-07-28T21:42:51",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.2.6",
    "name": "Cash flow planning",
    "start": "2026-07-28T21:42:51",
    "end": "2026-07-31T16:00:00",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.3",
    "name": "Contractor/ Team Mobilization",
    "start": "2026-07-31T16:00:00",
    "end": "2026-08-20T00:00:00",
    "color": "#22c55e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "2.3.1",
    "name": "Contractor selection",
    "start": "2026-07-31T16:00:00",
    "end": "2026-08-07T02:40:00",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.3.2",
    "name": "Labour arrangement",
    "start": "2026-08-07T02:40:00",
    "end": "2026-08-11T09:46:40",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.3.3",
    "name": "Engineer/supervisor assignment",
    "start": "2026-08-11T09:46:40",
    "end": "2026-08-13T13:20:00",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "2.3.4",
    "name": "Vendor / supplier finalization",
    "start": "2026-08-13T13:20:00",
    "end": "2026-08-20T00:00:00",
    "color": "#22c55e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3",
    "name": "Site Preparation & Temporary Works",
    "start": "2026-08-08T00:00:00",
    "end": "2026-09-04T00:00:00",
    "color": "#f97316",
    "level": 1,
    "isParent": true
  },
  {
    "id": "3.1",
    "name": "Site Setup",
    "start": "2026-08-08T00:00:00",
    "end": "2026-08-14T18:00:00",
    "color": "#f97316",
    "level": 2,
    "isParent": true
  },
  {
    "id": "3.1.1",
    "name": "Site clearing",
    "start": "2026-08-08T00:00:00",
    "end": "2026-08-09T19:12:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.1.2",
    "name": "Bush / debris removal",
    "start": "2026-08-09T19:12:00",
    "end": "2026-08-11T03:36:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.1.3",
    "name": "Temporary fencing",
    "start": "2026-08-11T03:36:00",
    "end": "2026-08-13T09:36:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.1.4",
    "name": "Site gate arrangement",
    "start": "2026-08-13T09:36:00",
    "end": "2026-08-14T07:12:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.1.5",
    "name": "Signboard installation",
    "start": "2026-08-14T07:12:00",
    "end": "2026-08-14T18:00:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.2",
    "name": "Temporary Facilities",
    "start": "2026-08-14T18:00:00",
    "end": "2026-08-21T12:00:00",
    "color": "#f97316",
    "level": 2,
    "isParent": true
  },
  {
    "id": "3.2.1",
    "name": "Labour shed setup",
    "start": "2026-08-14T18:00:00",
    "end": "2026-08-16T06:34:50",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.2.2",
    "name": "Site office setup",
    "start": "2026-08-16T06:34:50",
    "end": "2026-08-19T07:44:30",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.2.3",
    "name": "Store room setup",
    "start": "2026-08-19T07:44:30",
    "end": "2026-08-20T09:52:15",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.2.4",
    "name": "Temporary toilet setup",
    "start": "2026-08-20T09:52:15",
    "end": "2026-08-21T01:32:54",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.2.5",
    "name": "Security arrangement",
    "start": "2026-08-21T01:32:54",
    "end": "2026-08-21T12:00:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.3",
    "name": "Temporary Utilities",
    "start": "2026-08-21T12:00:00",
    "end": "2026-08-28T06:00:00",
    "color": "#f97316",
    "level": 2,
    "isParent": true
  },
  {
    "id": "3.3.1",
    "name": "Temporary electricity connection",
    "start": "2026-08-21T12:00:00",
    "end": "2026-08-24T10:52:30",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.3.2",
    "name": "Temporary water connection",
    "start": "2026-08-24T10:52:30",
    "end": "2026-08-26T13:30:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.3.3",
    "name": "Temporary drainage arrangement",
    "start": "2026-08-26T13:30:00",
    "end": "2026-08-28T06:00:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.4",
    "name": "Layout Setting Out",
    "start": "2026-08-28T06:00:00",
    "end": "2026-09-04T00:00:00",
    "color": "#f97316",
    "level": 2,
    "isParent": true
  },
  {
    "id": "3.4.1",
    "name": "Grid line marking",
    "start": "2026-08-28T06:00:00",
    "end": "2026-08-29T22:30:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.4.2",
    "name": "Building line marking",
    "start": "2026-08-29T22:30:00",
    "end": "2026-08-31T15:00:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.4.3",
    "name": "Column point marking",
    "start": "2026-08-31T15:00:00",
    "end": "2026-09-02T07:30:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "3.4.4",
    "name": "Foundation line marking",
    "start": "2026-09-02T07:30:00",
    "end": "2026-09-04T00:00:00",
    "color": "#f97316",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4",
    "name": "Foundation / Substructure Work",
    "start": "2026-09-01T00:00:00",
    "end": "2027-01-27T00:00:00",
    "color": "#a855f7",
    "level": 1,
    "isParent": true
  },
  {
    "id": "4.1",
    "name": "Excavation / Ground Preparation",
    "start": "2026-09-01T00:00:00",
    "end": "2026-09-19T12:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.1.1",
    "name": "Excavation marking",
    "start": "2026-09-01T00:00:00",
    "end": "2026-09-01T21:08:34",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.1.2",
    "name": "Earth cutting",
    "start": "2026-09-01T21:08:34",
    "end": "2026-09-15T02:17:08",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.1.3",
    "name": "Foundation pit preparation",
    "start": "2026-09-15T02:17:08",
    "end": "2026-09-19T11:59:59",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.2",
    "name": "Pile Work",
    "start": "2026-09-19T12:00:00",
    "end": "2026-10-08T00:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.2.1",
    "name": "Pile point setting",
    "start": "2026-09-19T12:00:00",
    "end": "2026-09-20T03:18:37",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.2.2",
    "name": "Pile machine mobilization",
    "start": "2026-09-20T03:18:37",
    "end": "2026-09-20T23:43:26",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.2.3",
    "name": "Pile boring / driving",
    "start": "2026-09-20T23:43:26",
    "end": "2026-09-27T08:49:39",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.2.4",
    "name": "Reinforcement cage preparation",
    "start": "2026-09-27T08:49:39",
    "end": "2026-10-02T16:24:49",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.2.5",
    "name": "Pile casting",
    "start": "2026-10-02T16:24:49",
    "end": "2026-10-08T00:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.3",
    "name": "Pile Head Work",
    "start": "2026-10-08T00:00:00",
    "end": "2026-10-26T12:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.3.1",
    "name": "Pile head marking",
    "start": "2026-10-08T00:00:00",
    "end": "2026-10-10T11:12:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.3.2",
    "name": "Pile head breaking",
    "start": "2026-10-10T11:12:00",
    "end": "2026-10-22T19:12:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.3.3",
    "name": "Cleaning pile top",
    "start": "2026-10-22T19:12:00",
    "end": "2026-10-26T12:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4",
    "name": "Pile Cap Work",
    "start": "2026-10-26T12:00:00",
    "end": "2026-11-14T00:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.4.1",
    "name": "Excavation for pile cap",
    "start": "2026-10-26T12:00:00",
    "end": "2026-10-29T03:25:42",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.2",
    "name": "PCC casting if required",
    "start": "2026-10-29T03:25:42",
    "end": "2026-10-30T06:36:44",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.3",
    "name": "Shuttering / formwork",
    "start": "2026-10-30T06:36:44",
    "end": "2026-11-01T22:02:26",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.4",
    "name": "Rod binding",
    "start": "2026-11-01T22:02:26",
    "end": "2026-11-05T16:39:11",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.5",
    "name": "Electrical / plumbing sleeves if needed",
    "start": "2026-11-05T16:39:11",
    "end": "2026-11-06T10:46:31",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.6",
    "name": "Pile cap casting",
    "start": "2026-11-06T10:46:31",
    "end": "2026-11-07T23:01:13",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.7",
    "name": "Formwork removal",
    "start": "2026-11-07T23:01:13",
    "end": "2026-11-08T17:08:34",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.4.8",
    "name": "Curing",
    "start": "2026-11-08T17:08:34",
    "end": "2026-11-14T00:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.5",
    "name": "Short Column / Pedestal Work",
    "start": "2026-11-14T00:00:00",
    "end": "2026-12-02T12:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.5.1",
    "name": "Reinforcement fixing",
    "start": "2026-11-14T00:00:00",
    "end": "2026-11-17T13:23:04",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.5.2",
    "name": "Shuttering",
    "start": "2026-11-17T13:23:04",
    "end": "2026-11-20T09:41:32",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.5.3",
    "name": "Casting",
    "start": "2026-11-20T09:41:32",
    "end": "2026-11-21T19:50:46",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.5.4",
    "name": "Formwork removal",
    "start": "2026-11-21T19:50:46",
    "end": "2026-11-22T12:55:23",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.5.5",
    "name": "Curing",
    "start": "2026-11-22T12:55:23",
    "end": "2026-12-02T12:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6",
    "name": "Underground Water Reservoir",
    "start": "2026-12-02T12:00:00",
    "end": "2026-12-21T00:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.6.1",
    "name": "Excavation",
    "start": "2026-12-02T12:00:00",
    "end": "2026-12-04T14:27:16",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.2",
    "name": "Base preparation",
    "start": "2026-12-04T14:27:16",
    "end": "2026-12-05T10:38:10",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.3",
    "name": "Waterproofing treatment if required",
    "start": "2026-12-05T10:38:10",
    "end": "2026-12-06T16:54:32",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.4",
    "name": "Base slab casting",
    "start": "2026-12-06T16:54:32",
    "end": "2026-12-07T13:05:27",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.5",
    "name": "Wall reinforcement and shuttering",
    "start": "2026-12-07T13:05:27",
    "end": "2026-12-10T01:38:10",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.6",
    "name": "Wall casting",
    "start": "2026-12-10T01:38:10",
    "end": "2026-12-10T21:49:05",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.7",
    "name": "Top slab casting",
    "start": "2026-12-10T21:49:05",
    "end": "2026-12-11T18:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.8",
    "name": "Pipe connection points",
    "start": "2026-12-11T18:00:00",
    "end": "2026-12-12T04:05:27",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.6.9",
    "name": "Curing",
    "start": "2026-12-12T04:05:27",
    "end": "2026-12-21T00:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7",
    "name": "Grade / Tie Beam Work",
    "start": "2026-12-21T00:00:00",
    "end": "2027-01-08T12:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.7.1",
    "name": "Earth cutting/ trench preparation",
    "start": "2026-12-21T00:00:00",
    "end": "2026-12-23T10:25:15",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7.2",
    "name": "Base preparation",
    "start": "2026-12-23T10:25:15",
    "end": "2026-12-24T21:28:25",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7.3",
    "name": "Formwork",
    "start": "2026-12-24T21:28:25",
    "end": "2026-12-27T07:53:41",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7.4",
    "name": "Rod binding",
    "start": "2026-12-27T07:53:41",
    "end": "2026-12-30T17:41:03",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7.5",
    "name": "Casting of grade beam",
    "start": "2026-12-30T17:41:03",
    "end": "2026-12-31T17:03:09",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7.6",
    "name": "Formwork removal",
    "start": "2026-12-31T17:03:09",
    "end": "2027-01-01T16:25:15",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.7.7",
    "name": "Curing",
    "start": "2027-01-01T16:25:15",
    "end": "2027-01-08T11:59:59",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.8",
    "name": "Backfilling & Filling Work",
    "start": "2027-01-08T12:00:00",
    "end": "2027-01-27T00:00:00",
    "color": "#a855f7",
    "level": 2,
    "isParent": true
  },
  {
    "id": "4.8.1",
    "name": "Backfilling around foundation",
    "start": "2027-01-08T12:00:00",
    "end": "2027-01-14T16:00:00",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.8.2",
    "name": "Layer-by-layer compaction",
    "start": "2027-01-14T16:00:00",
    "end": "2027-01-19T01:42:51",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.8.3",
    "name": "Sand filling inside plinth area",
    "start": "2027-01-19T01:42:51",
    "end": "2027-01-23T11:25:42",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "4.8.4",
    "name": "Watering and compaction",
    "start": "2027-01-23T11:25:42",
    "end": "2027-01-26T23:59:59",
    "color": "#a855f7",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5",
    "name": "Ground Floor / Plinth Level Work",
    "start": "2027-01-20T00:00:00",
    "end": "2027-02-17T00:00:00",
    "color": "#ef4444",
    "level": 1,
    "isParent": true
  },
  {
    "id": "5.1",
    "name": "Ground Floor Preparation",
    "start": "2027-01-20T00:00:00",
    "end": "2027-02-03T00:00:00",
    "color": "#ef4444",
    "level": 2,
    "isParent": true
  },
  {
    "id": "5.1.1",
    "name": "Soling",
    "start": "2027-01-20T00:00:00",
    "end": "2027-01-25T06:00:00",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.1.2",
    "name": "Sand bed",
    "start": "2027-01-25T06:00:00",
    "end": "2027-01-28T18:00:00",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.1.3",
    "name": "Polythene / membrane",
    "start": "2027-01-28T18:00:00",
    "end": "2027-01-30T12:00:00",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.1.4",
    "name": "PCC/floor base casting",
    "start": "2027-01-30T12:00:00",
    "end": "2027-02-03T00:00:00",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.2",
    "name": "Column Starter to Ground Floor",
    "start": "2027-02-03T00:00:00",
    "end": "2027-02-17T00:00:00",
    "color": "#ef4444",
    "level": 2,
    "isParent": true
  },
  {
    "id": "5.2.1",
    "name": "Column shuttering",
    "start": "2027-02-03T00:00:00",
    "end": "2027-02-06T05:32:18",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.2.2",
    "name": "Column casting",
    "start": "2027-02-06T05:32:18",
    "end": "2027-02-08T09:13:50",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.2.3",
    "name": "Formwork removal",
    "start": "2027-02-08T09:13:50",
    "end": "2027-02-09T11:04:36",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "5.2.4",
    "name": "Curing",
    "start": "2027-02-09T11:04:36",
    "end": "2027-02-16T23:59:59",
    "color": "#ef4444",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6",
    "name": "1st Floor Superstructure Work",
    "start": "2027-02-06T00:00:00",
    "end": "2027-03-06T00:00:00",
    "color": "#eab308",
    "level": 1,
    "isParent": true
  },
  {
    "id": "6.1",
    "name": "Column Work",
    "start": "2027-02-06T00:00:00",
    "end": "2027-02-13T00:00:00",
    "color": "#eab308",
    "level": 2,
    "isParent": true
  },
  {
    "id": "6.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-02-06T00:00:00",
    "end": "2027-02-06T21:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.1.2",
    "name": "Rod binding",
    "start": "2027-02-06T21:00:00",
    "end": "2027-02-07T18:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.1.3",
    "name": "Cover block placement",
    "start": "2027-02-07T18:00:00",
    "end": "2027-02-08T04:30:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.1.4",
    "name": "Formwork fixing",
    "start": "2027-02-08T04:30:00",
    "end": "2027-02-09T01:30:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.1.5",
    "name": "Column casting",
    "start": "2027-02-09T01:30:00",
    "end": "2027-02-09T12:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.1.6",
    "name": "Formwork removal",
    "start": "2027-02-09T12:00:00",
    "end": "2027-02-09T22:30:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.1.7",
    "name": "Curing",
    "start": "2027-02-09T22:30:00",
    "end": "2027-02-13T00:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2",
    "name": "Beam Work",
    "start": "2027-02-13T00:00:00",
    "end": "2027-02-20T00:00:00",
    "color": "#eab308",
    "level": 2,
    "isParent": true
  },
  {
    "id": "6.2.1",
    "name": "Bottom shuttering",
    "start": "2027-02-13T00:00:00",
    "end": "2027-02-13T14:36:31",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2.2",
    "name": "Side shuttering",
    "start": "2027-02-13T14:36:31",
    "end": "2027-02-14T05:13:02",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-02-14T05:13:02",
    "end": "2027-02-14T19:49:33",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2.4",
    "name": "Cover block placement",
    "start": "2027-02-14T19:49:33",
    "end": "2027-02-15T03:07:49",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2.5",
    "name": "Beam casting",
    "start": "2027-02-15T03:07:49",
    "end": "2027-02-15T10:26:05",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2.6",
    "name": "Formwork removal",
    "start": "2027-02-15T10:26:05",
    "end": "2027-02-15T17:44:20",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.2.7",
    "name": "Curing",
    "start": "2027-02-15T17:44:20",
    "end": "2027-02-20T00:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3",
    "name": "Slab Work",
    "start": "2027-02-20T00:00:00",
    "end": "2027-02-27T00:00:00",
    "color": "#eab308",
    "level": 2,
    "isParent": true
  },
  {
    "id": "6.3.1",
    "name": "Slab shuttering",
    "start": "2027-02-20T00:00:00",
    "end": "2027-02-20T14:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.2",
    "name": "Props / supports fixing",
    "start": "2027-02-20T14:00:00",
    "end": "2027-02-20T23:20:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.3",
    "name": "Slab level marking",
    "start": "2027-02-20T23:20:00",
    "end": "2027-02-21T04:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.4",
    "name": "Slab rod binding",
    "start": "2027-02-21T04:00:00",
    "end": "2027-02-21T18:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.5",
    "name": "Cover block placement",
    "start": "2027-02-21T18:00:00",
    "end": "2027-02-21T22:40:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-02-21T22:40:00",
    "end": "2027-02-22T03:20:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.7",
    "name": "Fan box / light box fixing",
    "start": "2027-02-22T03:20:00",
    "end": "2027-02-22T08:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-02-22T08:00:00",
    "end": "2027-02-22T12:40:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.9",
    "name": "Slab casting",
    "start": "2027-02-22T12:40:00",
    "end": "2027-02-22T17:20:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.10",
    "name": "Surface finishing",
    "start": "2027-02-22T17:20:00",
    "end": "2027-02-22T22:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.3.11",
    "name": "Curing",
    "start": "2027-02-22T22:00:00",
    "end": "2027-02-27T00:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4",
    "name": "Stair Work",
    "start": "2027-02-27T00:00:00",
    "end": "2027-03-06T00:00:00",
    "color": "#eab308",
    "level": 2,
    "isParent": true
  },
  {
    "id": "6.4.1",
    "name": "Stair level marking",
    "start": "2027-02-27T00:00:00",
    "end": "2027-02-27T07:38:10",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4.2",
    "name": "Stair formwork",
    "start": "2027-02-27T07:38:10",
    "end": "2027-02-27T22:54:32",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4.3",
    "name": "Stair reinforcement",
    "start": "2027-02-27T22:54:32",
    "end": "2027-02-28T14:10:54",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4.4",
    "name": "Landing reinforcement",
    "start": "2027-02-28T14:10:54",
    "end": "2027-02-28T21:49:05",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4.5",
    "name": "Casting",
    "start": "2027-02-28T21:49:05",
    "end": "2027-03-01T05:27:16",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4.6",
    "name": "Formwork removal",
    "start": "2027-03-01T05:27:16",
    "end": "2027-03-01T13:05:27",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "6.4.7",
    "name": "Curing",
    "start": "2027-03-01T13:05:27",
    "end": "2027-03-06T00:00:00",
    "color": "#eab308",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7",
    "name": "2nd Floor Superstructure Work",
    "start": "2027-02-23T00:00:00",
    "end": "2027-03-23T00:00:00",
    "color": "#14b8a6",
    "level": 1,
    "isParent": true
  },
  {
    "id": "7.1",
    "name": "Column Work",
    "start": "2027-02-23T00:00:00",
    "end": "2027-03-02T00:00:00",
    "color": "#14b8a6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "7.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-02-23T00:00:00",
    "end": "2027-02-23T21:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.1.2",
    "name": "Rod binding",
    "start": "2027-02-23T21:00:00",
    "end": "2027-02-24T18:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.1.3",
    "name": "Cover block placement",
    "start": "2027-02-24T18:00:00",
    "end": "2027-02-25T04:30:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.1.4",
    "name": "Formwork fixing",
    "start": "2027-02-25T04:30:00",
    "end": "2027-02-26T01:30:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.1.5",
    "name": "Column casting",
    "start": "2027-02-26T01:30:00",
    "end": "2027-02-26T12:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.1.6",
    "name": "Formwork removal",
    "start": "2027-02-26T12:00:00",
    "end": "2027-02-26T22:30:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.1.7",
    "name": "Curing",
    "start": "2027-02-26T22:30:00",
    "end": "2027-03-02T00:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2",
    "name": "Beam Work",
    "start": "2027-03-02T00:00:00",
    "end": "2027-03-09T00:00:00",
    "color": "#14b8a6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "7.2.1",
    "name": "Bottom shuttering",
    "start": "2027-03-02T00:00:00",
    "end": "2027-03-02T14:36:31",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2.2",
    "name": "Side shuttering",
    "start": "2027-03-02T14:36:31",
    "end": "2027-03-03T05:13:02",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-03-03T05:13:02",
    "end": "2027-03-03T19:49:33",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2.4",
    "name": "Cover block placement",
    "start": "2027-03-03T19:49:33",
    "end": "2027-03-04T03:07:49",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2.5",
    "name": "Beam casting",
    "start": "2027-03-04T03:07:49",
    "end": "2027-03-04T10:26:05",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2.6",
    "name": "Formwork removal",
    "start": "2027-03-04T10:26:05",
    "end": "2027-03-04T17:44:20",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.2.7",
    "name": "Curing",
    "start": "2027-03-04T17:44:20",
    "end": "2027-03-09T00:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3",
    "name": "Slab Work",
    "start": "2027-03-09T00:00:00",
    "end": "2027-03-16T00:00:00",
    "color": "#14b8a6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "7.3.1",
    "name": "Slab shuttering",
    "start": "2027-03-09T00:00:00",
    "end": "2027-03-09T14:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.2",
    "name": "Props/supports fixing",
    "start": "2027-03-09T14:00:00",
    "end": "2027-03-09T23:20:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.3",
    "name": "Slab level marking",
    "start": "2027-03-09T23:20:00",
    "end": "2027-03-10T04:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.4",
    "name": "Slab rod binding",
    "start": "2027-03-10T04:00:00",
    "end": "2027-03-10T18:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.5",
    "name": "Cover block placement",
    "start": "2027-03-10T18:00:00",
    "end": "2027-03-10T22:40:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-03-10T22:40:00",
    "end": "2027-03-11T03:20:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.7",
    "name": "Fan box / light box fixing",
    "start": "2027-03-11T03:20:00",
    "end": "2027-03-11T08:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-03-11T08:00:00",
    "end": "2027-03-11T12:40:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.9",
    "name": "Slab casting",
    "start": "2027-03-11T12:40:00",
    "end": "2027-03-11T17:20:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.10",
    "name": "Surface finishing",
    "start": "2027-03-11T17:20:00",
    "end": "2027-03-11T22:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.3.11",
    "name": "Curing",
    "start": "2027-03-11T22:00:00",
    "end": "2027-03-16T00:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4",
    "name": "Stair Work",
    "start": "2027-03-16T00:00:00",
    "end": "2027-03-23T00:00:00",
    "color": "#14b8a6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "7.4.1",
    "name": "Stair level marking",
    "start": "2027-03-16T00:00:00",
    "end": "2027-03-16T07:38:10",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4.2",
    "name": "Stair formwork",
    "start": "2027-03-16T07:38:10",
    "end": "2027-03-16T22:54:32",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4.3",
    "name": "Stair reinforcement",
    "start": "2027-03-16T22:54:32",
    "end": "2027-03-17T14:10:54",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4.4",
    "name": "Landing reinforcement",
    "start": "2027-03-17T14:10:54",
    "end": "2027-03-17T21:49:05",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4.5",
    "name": "Casting",
    "start": "2027-03-17T21:49:05",
    "end": "2027-03-18T05:27:16",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4.6",
    "name": "Formwork removal",
    "start": "2027-03-18T05:27:16",
    "end": "2027-03-18T13:05:27",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "7.4.7",
    "name": "Curing",
    "start": "2027-03-18T13:05:27",
    "end": "2027-03-23T00:00:00",
    "color": "#14b8a6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8",
    "name": "3rd Floor Superstructure Work",
    "start": "2027-03-12T00:00:00",
    "end": "2027-04-09T00:00:00",
    "color": "#ec4899",
    "level": 1,
    "isParent": true
  },
  {
    "id": "8.1",
    "name": "Column Work",
    "start": "2027-03-12T00:00:00",
    "end": "2027-03-19T00:00:00",
    "color": "#ec4899",
    "level": 2,
    "isParent": true
  },
  {
    "id": "8.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-03-12T00:00:00",
    "end": "2027-03-12T21:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.1.2",
    "name": "Rod binding",
    "start": "2027-03-12T21:00:00",
    "end": "2027-03-13T18:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.1.3",
    "name": "Cover block placement",
    "start": "2027-03-13T18:00:00",
    "end": "2027-03-14T04:30:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.1.4",
    "name": "Formwork fixing",
    "start": "2027-03-14T04:30:00",
    "end": "2027-03-15T01:30:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.1.5",
    "name": "Column casting",
    "start": "2027-03-15T01:30:00",
    "end": "2027-03-15T12:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.1.6",
    "name": "Formwork removal",
    "start": "2027-03-15T12:00:00",
    "end": "2027-03-15T22:30:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.1.7",
    "name": "Curing",
    "start": "2027-03-15T22:30:00",
    "end": "2027-03-19T00:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2",
    "name": "Beam Work",
    "start": "2027-03-19T00:00:00",
    "end": "2027-03-26T00:00:00",
    "color": "#ec4899",
    "level": 2,
    "isParent": true
  },
  {
    "id": "8.2.1",
    "name": "Bottom shuttering",
    "start": "2027-03-19T00:00:00",
    "end": "2027-03-19T14:36:31",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2.2",
    "name": "Side shuttering",
    "start": "2027-03-19T14:36:31",
    "end": "2027-03-20T05:13:02",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-03-20T05:13:02",
    "end": "2027-03-20T19:49:33",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2.4",
    "name": "Cover block placement",
    "start": "2027-03-20T19:49:33",
    "end": "2027-03-21T03:07:49",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2.5",
    "name": "Beam casting",
    "start": "2027-03-21T03:07:49",
    "end": "2027-03-21T10:26:05",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2.6",
    "name": "Formwork removal",
    "start": "2027-03-21T10:26:05",
    "end": "2027-03-21T17:44:20",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.2.7",
    "name": "Curing",
    "start": "2027-03-21T17:44:20",
    "end": "2027-03-26T00:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3",
    "name": "Slab Work",
    "start": "2027-03-26T00:00:00",
    "end": "2027-04-02T00:00:00",
    "color": "#ec4899",
    "level": 2,
    "isParent": true
  },
  {
    "id": "8.3.1",
    "name": "Slab shuttering",
    "start": "2027-03-26T00:00:00",
    "end": "2027-03-26T14:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.2",
    "name": "Props / supports fixing",
    "start": "2027-03-26T14:00:00",
    "end": "2027-03-26T23:20:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.3",
    "name": "Slab level marking",
    "start": "2027-03-26T23:20:00",
    "end": "2027-03-27T04:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.4",
    "name": "Slab rod binding",
    "start": "2027-03-27T04:00:00",
    "end": "2027-03-27T18:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.5",
    "name": "Cover block placement",
    "start": "2027-03-27T18:00:00",
    "end": "2027-03-27T22:40:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-03-27T22:40:00",
    "end": "2027-03-28T03:20:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.7",
    "name": "Fan box/light box fixing",
    "start": "2027-03-28T03:20:00",
    "end": "2027-03-28T08:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-03-28T08:00:00",
    "end": "2027-03-28T12:40:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.9",
    "name": "Slab casting",
    "start": "2027-03-28T12:40:00",
    "end": "2027-03-28T17:20:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.10",
    "name": "Surface finishing",
    "start": "2027-03-28T17:20:00",
    "end": "2027-03-28T22:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.3.11",
    "name": "Curing",
    "start": "2027-03-28T22:00:00",
    "end": "2027-04-02T00:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4",
    "name": "Stair Work",
    "start": "2027-04-02T00:00:00",
    "end": "2027-04-09T00:00:00",
    "color": "#ec4899",
    "level": 2,
    "isParent": true
  },
  {
    "id": "8.4.1",
    "name": "Stair level marking",
    "start": "2027-04-02T00:00:00",
    "end": "2027-04-02T07:38:10",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4.2",
    "name": "Stair formwork",
    "start": "2027-04-02T07:38:10",
    "end": "2027-04-02T22:54:32",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4.3",
    "name": "Stair reinforcement",
    "start": "2027-04-02T22:54:32",
    "end": "2027-04-03T14:10:54",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4.4",
    "name": "Landing reinforcement",
    "start": "2027-04-03T14:10:54",
    "end": "2027-04-03T21:49:05",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4.5",
    "name": "Casting",
    "start": "2027-04-03T21:49:05",
    "end": "2027-04-04T05:27:16",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4.6",
    "name": "Formwork removal",
    "start": "2027-04-04T05:27:16",
    "end": "2027-04-04T13:05:27",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "8.4.7",
    "name": "Curing",
    "start": "2027-04-04T13:05:27",
    "end": "2027-04-09T00:00:00",
    "color": "#ec4899",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9",
    "name": "4th Floor Superstructure Work",
    "start": "2027-03-29T00:00:00",
    "end": "2027-04-26T00:00:00",
    "color": "#6366f1",
    "level": 1,
    "isParent": true
  },
  {
    "id": "9.1",
    "name": "Column Work",
    "start": "2027-03-29T00:00:00",
    "end": "2027-04-05T00:00:00",
    "color": "#6366f1",
    "level": 2,
    "isParent": true
  },
  {
    "id": "9.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-03-29T00:00:00",
    "end": "2027-03-29T21:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.1.2",
    "name": "Rod binding",
    "start": "2027-03-29T21:00:00",
    "end": "2027-03-30T18:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.1.3",
    "name": "Cover block placement",
    "start": "2027-03-30T18:00:00",
    "end": "2027-03-31T04:30:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.1.4",
    "name": "Formwork fixing",
    "start": "2027-03-31T04:30:00",
    "end": "2027-04-01T01:30:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.1.5",
    "name": "Column casting",
    "start": "2027-04-01T01:30:00",
    "end": "2027-04-01T12:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.1.6",
    "name": "Formwork removal",
    "start": "2027-04-01T12:00:00",
    "end": "2027-04-01T22:30:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.1.7",
    "name": "Curing",
    "start": "2027-04-01T22:30:00",
    "end": "2027-04-05T00:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2",
    "name": "Beam Work",
    "start": "2027-04-05T00:00:00",
    "end": "2027-04-12T00:00:00",
    "color": "#6366f1",
    "level": 2,
    "isParent": true
  },
  {
    "id": "9.2.1",
    "name": "Bottom shuttering",
    "start": "2027-04-05T00:00:00",
    "end": "2027-04-05T14:36:31",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2.2",
    "name": "Side shuttering",
    "start": "2027-04-05T14:36:31",
    "end": "2027-04-06T05:13:02",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-04-06T05:13:02",
    "end": "2027-04-06T19:49:33",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2.4",
    "name": "Cover block placement",
    "start": "2027-04-06T19:49:33",
    "end": "2027-04-07T03:07:49",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2.5",
    "name": "Beam casting",
    "start": "2027-04-07T03:07:49",
    "end": "2027-04-07T10:26:05",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2.6",
    "name": "Formwork removal",
    "start": "2027-04-07T10:26:05",
    "end": "2027-04-07T17:44:20",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.2.7",
    "name": "Curing",
    "start": "2027-04-07T17:44:20",
    "end": "2027-04-12T00:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3",
    "name": "Slab Work",
    "start": "2027-04-12T00:00:00",
    "end": "2027-04-19T00:00:00",
    "color": "#6366f1",
    "level": 2,
    "isParent": true
  },
  {
    "id": "9.3.1",
    "name": "Slab shuttering",
    "start": "2027-04-12T00:00:00",
    "end": "2027-04-12T14:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.2",
    "name": "Props/supports fixing",
    "start": "2027-04-12T14:00:00",
    "end": "2027-04-12T23:20:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.3",
    "name": "Slab level marking",
    "start": "2027-04-12T23:20:00",
    "end": "2027-04-13T04:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.4",
    "name": "Slab rod binding",
    "start": "2027-04-13T04:00:00",
    "end": "2027-04-13T18:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.5",
    "name": "Cover block placement",
    "start": "2027-04-13T18:00:00",
    "end": "2027-04-13T22:40:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-04-13T22:40:00",
    "end": "2027-04-14T03:20:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.7",
    "name": "Fan box / light box fixing",
    "start": "2027-04-14T03:20:00",
    "end": "2027-04-14T08:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-04-14T08:00:00",
    "end": "2027-04-14T12:40:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.9",
    "name": "Slab casting",
    "start": "2027-04-14T12:40:00",
    "end": "2027-04-14T17:20:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.10",
    "name": "Surface finishing",
    "start": "2027-04-14T17:20:00",
    "end": "2027-04-14T22:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.3.11",
    "name": "Curing",
    "start": "2027-04-14T22:00:00",
    "end": "2027-04-19T00:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4",
    "name": "Stair Work",
    "start": "2027-04-19T00:00:00",
    "end": "2027-04-26T00:00:00",
    "color": "#6366f1",
    "level": 2,
    "isParent": true
  },
  {
    "id": "9.4.1",
    "name": "Stair level marking",
    "start": "2027-04-19T00:00:00",
    "end": "2027-04-19T07:38:10",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4.2",
    "name": "Stair formwork",
    "start": "2027-04-19T07:38:10",
    "end": "2027-04-19T22:54:32",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4.3",
    "name": "Stair reinforcement",
    "start": "2027-04-19T22:54:32",
    "end": "2027-04-20T14:10:54",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4.4",
    "name": "Landing reinforcement",
    "start": "2027-04-20T14:10:54",
    "end": "2027-04-20T21:49:05",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4.5",
    "name": "Casting",
    "start": "2027-04-20T21:49:05",
    "end": "2027-04-21T05:27:16",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4.6",
    "name": "Formwork removal",
    "start": "2027-04-21T05:27:16",
    "end": "2027-04-21T13:05:27",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "9.4.7",
    "name": "Curing",
    "start": "2027-04-21T13:05:27",
    "end": "2027-04-26T00:00:00",
    "color": "#6366f1",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10",
    "name": "5th Floor Superstructure Work",
    "start": "2027-04-15T00:00:00",
    "end": "2027-05-13T00:00:00",
    "color": "#84cc16",
    "level": 1,
    "isParent": true
  },
  {
    "id": "10.1",
    "name": "Column Work",
    "start": "2027-04-15T00:00:00",
    "end": "2027-04-22T00:00:00",
    "color": "#84cc16",
    "level": 2,
    "isParent": true
  },
  {
    "id": "10.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-04-15T00:00:00",
    "end": "2027-04-15T21:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.1.2",
    "name": "Rod binding",
    "start": "2027-04-15T21:00:00",
    "end": "2027-04-16T18:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.1.3",
    "name": "Cover block placement",
    "start": "2027-04-16T18:00:00",
    "end": "2027-04-17T04:30:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.1.4",
    "name": "Formwork fixing",
    "start": "2027-04-17T04:30:00",
    "end": "2027-04-18T01:30:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.1.5",
    "name": "Column casting",
    "start": "2027-04-18T01:30:00",
    "end": "2027-04-18T12:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.1.6",
    "name": "Formwork removal",
    "start": "2027-04-18T12:00:00",
    "end": "2027-04-18T22:30:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.1.7",
    "name": "Curing",
    "start": "2027-04-18T22:30:00",
    "end": "2027-04-22T00:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2",
    "name": "Beam Work",
    "start": "2027-04-22T00:00:00",
    "end": "2027-04-29T00:00:00",
    "color": "#84cc16",
    "level": 2,
    "isParent": true
  },
  {
    "id": "10.2.1",
    "name": "Bottom shuttering",
    "start": "2027-04-22T00:00:00",
    "end": "2027-04-22T14:36:31",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2.2",
    "name": "Side shuttering",
    "start": "2027-04-22T14:36:31",
    "end": "2027-04-23T05:13:02",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-04-23T05:13:02",
    "end": "2027-04-23T19:49:33",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2.4",
    "name": "Cover block placement",
    "start": "2027-04-23T19:49:33",
    "end": "2027-04-24T03:07:49",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2.5",
    "name": "Beam casting",
    "start": "2027-04-24T03:07:49",
    "end": "2027-04-24T10:26:05",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2.6",
    "name": "Formwork removal",
    "start": "2027-04-24T10:26:05",
    "end": "2027-04-24T17:44:20",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.2.7",
    "name": "Curing",
    "start": "2027-04-24T17:44:20",
    "end": "2027-04-29T00:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3",
    "name": "Slab Work",
    "start": "2027-04-29T00:00:00",
    "end": "2027-05-06T00:00:00",
    "color": "#84cc16",
    "level": 2,
    "isParent": true
  },
  {
    "id": "10.3.1",
    "name": "Slab shuttering",
    "start": "2027-04-29T00:00:00",
    "end": "2027-04-29T14:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.2",
    "name": "Props/supports fixing",
    "start": "2027-04-29T14:00:00",
    "end": "2027-04-29T23:20:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.3",
    "name": "Slab level marking",
    "start": "2027-04-29T23:20:00",
    "end": "2027-04-30T04:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.4",
    "name": "Slab rod binding",
    "start": "2027-04-30T04:00:00",
    "end": "2027-04-30T18:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.5",
    "name": "Cover block placement",
    "start": "2027-04-30T18:00:00",
    "end": "2027-04-30T22:40:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-04-30T22:40:00",
    "end": "2027-05-01T03:20:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.7",
    "name": "Fan box/light box fixing",
    "start": "2027-05-01T03:20:00",
    "end": "2027-05-01T08:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-05-01T08:00:00",
    "end": "2027-05-01T12:40:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.9",
    "name": "Slab casting",
    "start": "2027-05-01T12:40:00",
    "end": "2027-05-01T17:20:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.10",
    "name": "Surface finishing",
    "start": "2027-05-01T17:20:00",
    "end": "2027-05-01T22:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.3.11",
    "name": "Curing",
    "start": "2027-05-01T22:00:00",
    "end": "2027-05-06T00:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4",
    "name": "Stair Work",
    "start": "2027-05-06T00:00:00",
    "end": "2027-05-13T00:00:00",
    "color": "#84cc16",
    "level": 2,
    "isParent": true
  },
  {
    "id": "10.4.1",
    "name": "Stair level marking",
    "start": "2027-05-06T00:00:00",
    "end": "2027-05-06T07:38:10",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4.2",
    "name": "Stair formwork",
    "start": "2027-05-06T07:38:10",
    "end": "2027-05-06T22:54:32",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4.3",
    "name": "Stair reinforcement",
    "start": "2027-05-06T22:54:32",
    "end": "2027-05-07T14:10:54",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4.4",
    "name": "Landing reinforcement",
    "start": "2027-05-07T14:10:54",
    "end": "2027-05-07T21:49:05",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4.5",
    "name": "Casting",
    "start": "2027-05-07T21:49:05",
    "end": "2027-05-08T05:27:16",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4.6",
    "name": "Formwork removal",
    "start": "2027-05-08T05:27:16",
    "end": "2027-05-08T13:05:27",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "10.4.7",
    "name": "Curing",
    "start": "2027-05-08T13:05:27",
    "end": "2027-05-13T00:00:00",
    "color": "#84cc16",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11",
    "name": "6th Floor Superstructure Work",
    "start": "2027-05-02T00:00:00",
    "end": "2027-05-30T00:00:00",
    "color": "#0ea5e9",
    "level": 1,
    "isParent": true
  },
  {
    "id": "11.1",
    "name": "Column Work",
    "start": "2027-05-02T00:00:00",
    "end": "2027-05-09T00:00:00",
    "color": "#0ea5e9",
    "level": 2,
    "isParent": true
  },
  {
    "id": "11.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-05-02T00:00:00",
    "end": "2027-05-02T21:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.1.2",
    "name": "Rod binding",
    "start": "2027-05-02T21:00:00",
    "end": "2027-05-03T18:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.1.3",
    "name": "Cover block placement",
    "start": "2027-05-03T18:00:00",
    "end": "2027-05-04T04:30:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.1.4",
    "name": "Formwork fixing",
    "start": "2027-05-04T04:30:00",
    "end": "2027-05-05T01:30:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.1.5",
    "name": "Column casting",
    "start": "2027-05-05T01:30:00",
    "end": "2027-05-05T12:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.1.6",
    "name": "Formwork removal",
    "start": "2027-05-05T12:00:00",
    "end": "2027-05-05T22:30:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.1.7",
    "name": "Curing",
    "start": "2027-05-05T22:30:00",
    "end": "2027-05-09T00:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2",
    "name": "Beam Work",
    "start": "2027-05-09T00:00:00",
    "end": "2027-05-16T00:00:00",
    "color": "#0ea5e9",
    "level": 2,
    "isParent": true
  },
  {
    "id": "11.2.1",
    "name": "Bottom shuttering",
    "start": "2027-05-09T00:00:00",
    "end": "2027-05-09T14:36:31",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2.2",
    "name": "Side shuttering",
    "start": "2027-05-09T14:36:31",
    "end": "2027-05-10T05:13:02",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-05-10T05:13:02",
    "end": "2027-05-10T19:49:33",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2.4",
    "name": "Cover block placement",
    "start": "2027-05-10T19:49:33",
    "end": "2027-05-11T03:07:49",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2.5",
    "name": "Beam casting",
    "start": "2027-05-11T03:07:49",
    "end": "2027-05-11T10:26:05",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2.6",
    "name": "Formwork removal",
    "start": "2027-05-11T10:26:05",
    "end": "2027-05-11T17:44:20",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.2.7",
    "name": "Curing",
    "start": "2027-05-11T17:44:20",
    "end": "2027-05-16T00:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3",
    "name": "Slab Work",
    "start": "2027-05-16T00:00:00",
    "end": "2027-05-23T00:00:00",
    "color": "#0ea5e9",
    "level": 2,
    "isParent": true
  },
  {
    "id": "11.3.1",
    "name": "Slab shuttering",
    "start": "2027-05-16T00:00:00",
    "end": "2027-05-16T14:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.2",
    "name": "Props / supports fixing",
    "start": "2027-05-16T14:00:00",
    "end": "2027-05-16T23:20:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.3",
    "name": "Slab level marking",
    "start": "2027-05-16T23:20:00",
    "end": "2027-05-17T04:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.4",
    "name": "Slab rod binding",
    "start": "2027-05-17T04:00:00",
    "end": "2027-05-17T18:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.5",
    "name": "Cover block placement",
    "start": "2027-05-17T18:00:00",
    "end": "2027-05-17T22:40:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-05-17T22:40:00",
    "end": "2027-05-18T03:20:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.7",
    "name": "Fan box/light box fixing",
    "start": "2027-05-18T03:20:00",
    "end": "2027-05-18T08:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-05-18T08:00:00",
    "end": "2027-05-18T12:40:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.9",
    "name": "Slab casting",
    "start": "2027-05-18T12:40:00",
    "end": "2027-05-18T17:20:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.10",
    "name": "Surface finishing",
    "start": "2027-05-18T17:20:00",
    "end": "2027-05-18T22:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.3.11",
    "name": "Curing",
    "start": "2027-05-18T22:00:00",
    "end": "2027-05-23T00:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4",
    "name": "Stair Work",
    "start": "2027-05-23T00:00:00",
    "end": "2027-05-30T00:00:00",
    "color": "#0ea5e9",
    "level": 2,
    "isParent": true
  },
  {
    "id": "11.4.1",
    "name": "Stair level marking",
    "start": "2027-05-23T00:00:00",
    "end": "2027-05-23T07:38:10",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4.2",
    "name": "Stair formwork",
    "start": "2027-05-23T07:38:10",
    "end": "2027-05-23T22:54:32",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4.3",
    "name": "Stair reinforcement",
    "start": "2027-05-23T22:54:32",
    "end": "2027-05-24T14:10:54",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4.4",
    "name": "Landing reinforcement",
    "start": "2027-05-24T14:10:54",
    "end": "2027-05-24T21:49:05",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4.5",
    "name": "Casting",
    "start": "2027-05-24T21:49:05",
    "end": "2027-05-25T05:27:16",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4.6",
    "name": "Formwork removal",
    "start": "2027-05-25T05:27:16",
    "end": "2027-05-25T13:05:27",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "11.4.7",
    "name": "Curing",
    "start": "2027-05-25T13:05:27",
    "end": "2027-05-30T00:00:00",
    "color": "#0ea5e9",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12",
    "name": "7th Floor Superstructure Work",
    "start": "2027-05-19T00:00:00",
    "end": "2027-06-16T00:00:00",
    "color": "#f43f5e",
    "level": 1,
    "isParent": true
  },
  {
    "id": "12.1",
    "name": "Column Work",
    "start": "2027-05-19T00:00:00",
    "end": "2027-05-26T00:00:00",
    "color": "#f43f5e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "12.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-05-19T00:00:00",
    "end": "2027-05-19T21:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.1.2",
    "name": "Rod binding",
    "start": "2027-05-19T21:00:00",
    "end": "2027-05-20T18:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.1.3",
    "name": "Cover block placement",
    "start": "2027-05-20T18:00:00",
    "end": "2027-05-21T04:30:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.1.4",
    "name": "Formwork fixing",
    "start": "2027-05-21T04:30:00",
    "end": "2027-05-22T01:30:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.1.5",
    "name": "Column casting",
    "start": "2027-05-22T01:30:00",
    "end": "2027-05-22T12:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.1.6",
    "name": "Formwork removal",
    "start": "2027-05-22T12:00:00",
    "end": "2027-05-22T22:30:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.1.7",
    "name": "Curing",
    "start": "2027-05-22T22:30:00",
    "end": "2027-05-26T00:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2",
    "name": "Beam Work",
    "start": "2027-05-26T00:00:00",
    "end": "2027-06-02T00:00:00",
    "color": "#f43f5e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "12.2.1",
    "name": "Bottom shuttering",
    "start": "2027-05-26T00:00:00",
    "end": "2027-05-26T14:36:31",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2.2",
    "name": "Side shuttering",
    "start": "2027-05-26T14:36:31",
    "end": "2027-05-27T05:13:02",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-05-27T05:13:02",
    "end": "2027-05-27T19:49:33",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2.4",
    "name": "Cover block placement",
    "start": "2027-05-27T19:49:33",
    "end": "2027-05-28T03:07:49",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2.5",
    "name": "Beam casting",
    "start": "2027-05-28T03:07:49",
    "end": "2027-05-28T10:26:05",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2.6",
    "name": "Formwork removal",
    "start": "2027-05-28T10:26:05",
    "end": "2027-05-28T17:44:20",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.2.7",
    "name": "Curing",
    "start": "2027-05-28T17:44:20",
    "end": "2027-06-02T00:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3",
    "name": "Slab Work",
    "start": "2027-06-02T00:00:00",
    "end": "2027-06-09T00:00:00",
    "color": "#f43f5e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "12.3.1",
    "name": "Slab shuttering",
    "start": "2027-06-02T00:00:00",
    "end": "2027-06-02T14:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.2",
    "name": "Props/supports fixing",
    "start": "2027-06-02T14:00:00",
    "end": "2027-06-02T23:20:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.3",
    "name": "Slab level marking",
    "start": "2027-06-02T23:20:00",
    "end": "2027-06-03T04:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.4",
    "name": "Slab rod binding",
    "start": "2027-06-03T04:00:00",
    "end": "2027-06-03T18:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.5",
    "name": "Cover block placement",
    "start": "2027-06-03T18:00:00",
    "end": "2027-06-03T22:40:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-06-03T22:40:00",
    "end": "2027-06-04T03:20:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.7",
    "name": "Fan box / light box fixing",
    "start": "2027-06-04T03:20:00",
    "end": "2027-06-04T08:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-06-04T08:00:00",
    "end": "2027-06-04T12:40:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.9",
    "name": "Slab casting",
    "start": "2027-06-04T12:40:00",
    "end": "2027-06-04T17:20:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.10",
    "name": "Surface finishing",
    "start": "2027-06-04T17:20:00",
    "end": "2027-06-04T22:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.3.11",
    "name": "Curing",
    "start": "2027-06-04T22:00:00",
    "end": "2027-06-09T00:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4",
    "name": "Stair Work",
    "start": "2027-06-09T00:00:00",
    "end": "2027-06-16T00:00:00",
    "color": "#f43f5e",
    "level": 2,
    "isParent": true
  },
  {
    "id": "12.4.1",
    "name": "Stair level marking",
    "start": "2027-06-09T00:00:00",
    "end": "2027-06-09T07:38:10",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4.2",
    "name": "Stair formwork",
    "start": "2027-06-09T07:38:10",
    "end": "2027-06-09T22:54:32",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4.3",
    "name": "Stair reinforcement",
    "start": "2027-06-09T22:54:32",
    "end": "2027-06-10T14:10:54",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4.4",
    "name": "Landing reinforcement",
    "start": "2027-06-10T14:10:54",
    "end": "2027-06-10T21:49:05",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4.5",
    "name": "Casting",
    "start": "2027-06-10T21:49:05",
    "end": "2027-06-11T05:27:16",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4.6",
    "name": "Formwork removal",
    "start": "2027-06-11T05:27:16",
    "end": "2027-06-11T13:05:27",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "12.4.7",
    "name": "Curing",
    "start": "2027-06-11T13:05:27",
    "end": "2027-06-16T00:00:00",
    "color": "#f43f5e",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13",
    "name": "8th Floor Superstructure Work",
    "start": "2027-06-05T00:00:00",
    "end": "2027-07-03T00:00:00",
    "color": "#8b5cf6",
    "level": 1,
    "isParent": true
  },
  {
    "id": "13.1",
    "name": "Column Work",
    "start": "2027-06-05T00:00:00",
    "end": "2027-06-12T00:00:00",
    "color": "#8b5cf6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "13.1.1",
    "name": "Rebar cutting and bending",
    "start": "2027-06-05T00:00:00",
    "end": "2027-06-05T21:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.1.2",
    "name": "Rod binding",
    "start": "2027-06-05T21:00:00",
    "end": "2027-06-06T18:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.1.3",
    "name": "Cover block placement",
    "start": "2027-06-06T18:00:00",
    "end": "2027-06-07T04:30:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.1.4",
    "name": "Formwork fixing",
    "start": "2027-06-07T04:30:00",
    "end": "2027-06-08T01:30:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.1.5",
    "name": "Column casting",
    "start": "2027-06-08T01:30:00",
    "end": "2027-06-08T12:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.1.6",
    "name": "Formwork removal",
    "start": "2027-06-08T12:00:00",
    "end": "2027-06-08T22:30:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.1.7",
    "name": "Curing",
    "start": "2027-06-08T22:30:00",
    "end": "2027-06-12T00:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2",
    "name": "Beam Work",
    "start": "2027-06-12T00:00:00",
    "end": "2027-06-19T00:00:00",
    "color": "#8b5cf6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "13.2.1",
    "name": "Bottom shuttering",
    "start": "2027-06-12T00:00:00",
    "end": "2027-06-12T14:36:31",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2.2",
    "name": "Side shuttering",
    "start": "2027-06-12T14:36:31",
    "end": "2027-06-13T05:13:02",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2.3",
    "name": "Beam reinforcement binding",
    "start": "2027-06-13T05:13:02",
    "end": "2027-06-13T19:49:33",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2.4",
    "name": "Cover block placement",
    "start": "2027-06-13T19:49:33",
    "end": "2027-06-14T03:07:49",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2.5",
    "name": "Beam casting",
    "start": "2027-06-14T03:07:49",
    "end": "2027-06-14T10:26:05",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2.6",
    "name": "Formwork removal",
    "start": "2027-06-14T10:26:05",
    "end": "2027-06-14T17:44:20",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.2.7",
    "name": "Curing",
    "start": "2027-06-14T17:44:20",
    "end": "2027-06-19T00:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3",
    "name": "Slab Work",
    "start": "2027-06-19T00:00:00",
    "end": "2027-06-26T00:00:00",
    "color": "#8b5cf6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "13.3.1",
    "name": "Slab shuttering",
    "start": "2027-06-19T00:00:00",
    "end": "2027-06-19T14:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.2",
    "name": "Props / supports fixing",
    "start": "2027-06-19T14:00:00",
    "end": "2027-06-19T23:20:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.3",
    "name": "Slab level marking",
    "start": "2027-06-19T23:20:00",
    "end": "2027-06-20T04:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.4",
    "name": "Slab rod binding",
    "start": "2027-06-20T04:00:00",
    "end": "2027-06-20T18:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.5",
    "name": "Cover block placement",
    "start": "2027-06-20T18:00:00",
    "end": "2027-06-20T22:40:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.6",
    "name": "Electrical pipe fitting",
    "start": "2027-06-20T22:40:00",
    "end": "2027-06-21T03:20:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.7",
    "name": "Fan box / light box fixing",
    "start": "2027-06-21T03:20:00",
    "end": "2027-06-21T08:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.8",
    "name": "Plumbing sleeve if needed",
    "start": "2027-06-21T08:00:00",
    "end": "2027-06-21T12:40:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.9",
    "name": "Slab casting",
    "start": "2027-06-21T12:40:00",
    "end": "2027-06-21T17:20:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.10",
    "name": "Surface finishing",
    "start": "2027-06-21T17:20:00",
    "end": "2027-06-21T22:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.3.11",
    "name": "Curing",
    "start": "2027-06-21T22:00:00",
    "end": "2027-06-26T00:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4",
    "name": "Stair Work",
    "start": "2027-06-26T00:00:00",
    "end": "2027-07-03T00:00:00",
    "color": "#8b5cf6",
    "level": 2,
    "isParent": true
  },
  {
    "id": "13.4.1",
    "name": "Stair level marking",
    "start": "2027-06-26T00:00:00",
    "end": "2027-06-26T07:38:10",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4.2",
    "name": "Stair formwork",
    "start": "2027-06-26T07:38:10",
    "end": "2027-06-26T22:54:32",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4.3",
    "name": "Stair reinforcement",
    "start": "2027-06-26T22:54:32",
    "end": "2027-06-27T14:10:54",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4.4",
    "name": "Landing reinforcement",
    "start": "2027-06-27T14:10:54",
    "end": "2027-06-27T21:49:05",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4.5",
    "name": "Casting",
    "start": "2027-06-27T21:49:05",
    "end": "2027-06-28T05:27:16",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4.6",
    "name": "Formwork removal",
    "start": "2027-06-28T05:27:16",
    "end": "2027-06-28T13:05:27",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "13.4.7",
    "name": "Curing",
    "start": "2027-06-28T13:05:27",
    "end": "2027-07-03T00:00:00",
    "color": "#8b5cf6",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14",
    "name": "Roof Work",
    "start": "2027-06-29T00:00:00",
    "end": "2027-08-10T00:00:00",
    "color": "#10b981",
    "level": 1,
    "isParent": true
  },
  {
    "id": "14.1",
    "name": "Roof Slab Completion",
    "start": "2027-06-29T00:00:00",
    "end": "2027-07-13T00:00:00",
    "color": "#10b981",
    "level": 2,
    "isParent": true
  },
  {
    "id": "14.1.1",
    "name": "Final roof slab casting",
    "start": "2027-06-29T00:00:00",
    "end": "2027-06-30T02:52:48",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.1.2",
    "name": "Roof beam casting",
    "start": "2027-06-30T02:52:48",
    "end": "2027-07-01T05:45:36",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.1.3",
    "name": "Curing",
    "start": "2027-07-01T05:45:36",
    "end": "2027-07-13T00:00:00",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.2",
    "name": "Roof Waterproofing",
    "start": "2027-07-13T00:00:00",
    "end": "2027-07-27T00:00:00",
    "color": "#10b981",
    "level": 2,
    "isParent": true
  },
  {
    "id": "14.2.1",
    "name": "Surface cleaning",
    "start": "2027-07-13T00:00:00",
    "end": "2027-07-15T00:00:00",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.2.2",
    "name": "Slope making",
    "start": "2027-07-15T00:00:00",
    "end": "2027-07-19T00:00:00",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.2.3",
    "name": "Waterproofing treatment",
    "start": "2027-07-19T00:00:00",
    "end": "2027-07-24T00:00:00",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.2.4",
    "name": "Protective screed if required",
    "start": "2027-07-24T00:00:00",
    "end": "2027-07-27T00:00:00",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.3",
    "name": "Roof Finishing",
    "start": "2027-07-27T00:00:00",
    "end": "2027-08-10T00:00:00",
    "color": "#10b981",
    "level": 2,
    "isParent": true
  },
  {
    "id": "14.3.1",
    "name": "Parapet wall work",
    "start": "2027-07-27T00:00:00",
    "end": "2027-07-31T02:49:24",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.3.2",
    "name": "Roof tiles / finishing if needed",
    "start": "2027-07-31T02:49:24",
    "end": "2027-08-05T01:24:42",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.3.3",
    "name": "Rainwater outlet fixing",
    "start": "2027-08-05T01:24:42",
    "end": "2027-08-06T16:56:28",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "14.3.4",
    "name": "Overhead water tank base if required",
    "start": "2027-08-06T16:56:28",
    "end": "2027-08-10T00:00:00",
    "color": "#10b981",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15",
    "name": "Masonry / Wall Work",
    "start": "2027-02-06T00:00:00",
    "end": "2027-09-04T00:00:00",
    "color": "#fb923c",
    "level": 1,
    "isParent": true
  },
  {
    "id": "15.1",
    "name": "Brick Wall Layout",
    "start": "2027-02-06T00:00:00",
    "end": "2027-03-30T12:00:00",
    "color": "#fb923c",
    "level": 2,
    "isParent": true
  },
  {
    "id": "15.1.1",
    "name": "Wall line marking",
    "start": "2027-02-06T00:00:00",
    "end": "2027-02-23T12:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.1.2",
    "name": "Door opening marking",
    "start": "2027-02-23T12:00:00",
    "end": "2027-03-04T06:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.1.3",
    "name": "Window opening marking",
    "start": "2027-03-04T06:00:00",
    "end": "2027-03-13T00:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.1.4",
    "name": "Block / brick quantity planning",
    "start": "2027-03-13T00:00:00",
    "end": "2027-03-30T12:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.2",
    "name": "Brick / Block Work",
    "start": "2027-03-30T12:00:00",
    "end": "2027-05-22T00:00:00",
    "color": "#fb923c",
    "level": 2,
    "isParent": true
  },
  {
    "id": "15.2.1",
    "name": "Brick soaking if required",
    "start": "2027-03-30T12:00:00",
    "end": "2027-04-02T10:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.2.2",
    "name": "Mortar preparation",
    "start": "2027-04-02T10:00:00",
    "end": "2027-04-05T08:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.2.3",
    "name": "Wall construction",
    "start": "2027-04-05T08:00:00",
    "end": "2027-05-10T08:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.2.4",
    "name": "Lintel level keeping",
    "start": "2027-05-10T08:00:00",
    "end": "2027-05-13T06:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.2.5",
    "name": "Sill level keeping",
    "start": "2027-05-13T06:00:00",
    "end": "2027-05-16T04:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.2.6",
    "name": "Joint finishing",
    "start": "2027-05-16T04:00:00",
    "end": "2027-05-22T00:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.3",
    "name": "Lintel & Sill Work",
    "start": "2027-05-22T00:00:00",
    "end": "2027-07-13T12:00:00",
    "color": "#fb923c",
    "level": 2,
    "isParent": true
  },
  {
    "id": "15.3.1",
    "name": "Lintel shuttering",
    "start": "2027-05-22T00:00:00",
    "end": "2027-05-30T18:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.3.2",
    "name": "Rod fixing",
    "start": "2027-05-30T18:00:00",
    "end": "2027-06-04T03:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.3.3",
    "name": "Lintel casting",
    "start": "2027-06-04T03:00:00",
    "end": "2027-06-08T12:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.3.4",
    "name": "Sill casting if needed",
    "start": "2027-06-08T12:00:00",
    "end": "2027-06-12T21:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.3.5",
    "name": "Curing",
    "start": "2027-06-12T21:00:00",
    "end": "2027-07-13T12:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "15.4",
    "name": "Choukat / Frame / Grill Preparation",
    "start": "2027-07-13T12:00:00",
    "end": "2027-09-04T00:00:00",
    "color": "#fb923c",
    "level": 2,
    "isParent": true
  },
  {
    "id": "15.4.1",
    "name": "Grill fixing support arrangement",
    "start": "2027-07-13T12:00:00",
    "end": "2027-09-04T00:00:00",
    "color": "#fb923c",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16",
    "name": "Electrical, Plumbing & Sanitary Rough Work",
    "start": "2027-05-07T00:00:00",
    "end": "2027-10-19T00:00:00",
    "color": "#64748b",
    "level": 1,
    "isParent": true
  },
  {
    "id": "16.1",
    "name": "Electrical Rough-In",
    "start": "2027-05-07T00:00:00",
    "end": "2027-07-01T00:00:00",
    "color": "#64748b",
    "level": 2,
    "isParent": true
  },
  {
    "id": "16.1.1",
    "name": "Point marking as per drawing",
    "start": "2027-05-07T00:00:00",
    "end": "2027-05-13T11:17:38",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.1.2",
    "name": "Groove cutting in wall",
    "start": "2027-05-13T11:17:38",
    "end": "2027-05-26T09:52:56",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.1.3",
    "name": "Conduit pipe setting",
    "start": "2027-05-26T09:52:56",
    "end": "2027-06-05T02:49:24",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.1.4",
    "name": "Switch box fixing",
    "start": "2027-06-05T02:49:24",
    "end": "2027-06-11T14:07:03",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.1.5",
    "name": "Junction box fixing",
    "start": "2027-06-11T14:07:03",
    "end": "2027-06-18T01:24:42",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.1.6",
    "name": "DB location preparation",
    "start": "2027-06-18T01:24:42",
    "end": "2027-06-21T07:03:31",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.1.7",
    "name": "Earthing pipe / point arrangement",
    "start": "2027-06-21T07:03:31",
    "end": "2027-06-30T23:59:59",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.2",
    "name": "Plumbing Rough-In",
    "start": "2027-07-01T00:00:00",
    "end": "2027-08-25T00:00:00",
    "color": "#64748b",
    "level": 2,
    "isParent": true
  },
  {
    "id": "16.2.1",
    "name": "Water line marking",
    "start": "2027-07-01T00:00:00",
    "end": "2027-07-03T18:00:00",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.2.2",
    "name": "Pipe routing",
    "start": "2027-07-03T18:00:00",
    "end": "2027-07-12T00:00:00",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.2.3",
    "name": "Concealed pipe setting",
    "start": "2027-07-12T00:00:00",
    "end": "2027-07-23T00:00:00",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.2.4",
    "name": "Kitchen line setup",
    "start": "2027-07-23T00:00:00",
    "end": "2027-07-31T06:00:00",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.2.5",
    "name": "Toilet line setup",
    "start": "2027-07-31T06:00:00",
    "end": "2027-08-11T06:00:00",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.2.6",
    "name": "Vertical stack line setup",
    "start": "2027-08-11T06:00:00",
    "end": "2027-08-25T00:00:00",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.3",
    "name": "Sanitary / Drainage Rough-In",
    "start": "2027-08-25T00:00:00",
    "end": "2027-10-19T00:00:00",
    "color": "#64748b",
    "level": 2,
    "isParent": true
  },
  {
    "id": "16.3.1",
    "name": "Soil pipe setting",
    "start": "2027-08-25T00:00:00",
    "end": "2027-09-06T16:36:55",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.3.2",
    "name": "Waste pipe setting",
    "start": "2027-09-06T16:36:55",
    "end": "2027-09-19T09:13:50",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.3.3",
    "name": "Floor trap fixing",
    "start": "2027-09-19T09:13:50",
    "end": "2027-09-27T20:18:27",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.3.4",
    "name": "Cleanout point fixing",
    "start": "2027-09-27T20:18:27",
    "end": "2027-10-02T01:50:46",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "16.3.5",
    "name": "Inspection chamber line connection",
    "start": "2027-10-02T01:50:46",
    "end": "2027-10-18T23:59:59",
    "color": "#64748b",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17",
    "name": "Plaster Work",
    "start": "2027-09-06T00:00:00",
    "end": "2028-02-01T00:00:00",
    "color": "#06b6d4",
    "level": 1,
    "isParent": true
  },
  {
    "id": "17.1",
    "name": "Surface Preparation",
    "start": "2027-09-06T00:00:00",
    "end": "2027-10-13T00:00:00",
    "color": "#06b6d4",
    "level": 2,
    "isParent": true
  },
  {
    "id": "17.1.1",
    "name": "Wall cleaning",
    "start": "2027-09-06T00:00:00",
    "end": "2027-09-15T06:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.1.2",
    "name": "Joint hacking / roughening",
    "start": "2027-09-15T06:00:00",
    "end": "2027-09-29T03:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.1.3",
    "name": "Surface wetting",
    "start": "2027-09-29T03:00:00",
    "end": "2027-10-03T18:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.1.4",
    "name": "Corner bead / guide setting if needed",
    "start": "2027-10-03T18:00:00",
    "end": "2027-10-13T00:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.2",
    "name": "Internal Plaster",
    "start": "2027-10-13T00:00:00",
    "end": "2027-11-19T00:00:00",
    "color": "#06b6d4",
    "level": 2,
    "isParent": true
  },
  {
    "id": "17.2.1",
    "name": "Wall plaster",
    "start": "2027-10-13T00:00:00",
    "end": "2027-10-26T16:53:20",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.2.2",
    "name": "Column plaster",
    "start": "2027-10-26T16:53:20",
    "end": "2027-11-01T04:26:40",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.2.3",
    "name": "Beam plaster",
    "start": "2027-11-01T04:26:40",
    "end": "2027-11-06T16:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.2.4",
    "name": "Ceiling plaster",
    "start": "2027-11-06T16:00:00",
    "end": "2027-11-14T21:20:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.2.5",
    "name": "Surface smooth finishing",
    "start": "2027-11-14T21:20:00",
    "end": "2027-11-19T00:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.3",
    "name": "External Plaster",
    "start": "2027-11-19T00:00:00",
    "end": "2027-12-26T00:00:00",
    "color": "#06b6d4",
    "level": 2,
    "isParent": true
  },
  {
    "id": "17.3.1",
    "name": "Outer wall cleaning",
    "start": "2027-11-19T00:00:00",
    "end": "2027-11-25T17:27:16",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.3.2",
    "name": "External plaster",
    "start": "2027-11-25T17:27:16",
    "end": "2027-12-20T22:54:32",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.3.3",
    "name": "Weather protection treatment",
    "start": "2027-12-20T22:54:32",
    "end": "2027-12-25T23:59:59",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.4",
    "name": "Curing",
    "start": "2027-12-26T00:00:00",
    "end": "2028-02-01T00:00:00",
    "color": "#06b6d4",
    "level": 2,
    "isParent": true
  },
  {
    "id": "17.4.1",
    "name": "Wall plaster curing",
    "start": "2027-12-26T00:00:00",
    "end": "2028-01-13T12:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "17.4.2",
    "name": "Ceiling plaster curing",
    "start": "2028-01-13T12:00:00",
    "end": "2028-02-01T00:00:00",
    "color": "#06b6d4",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18",
    "name": "Floor Base & Tile Work",
    "start": "2027-12-28T00:00:00",
    "end": "2028-04-28T00:00:00",
    "color": "#d97706",
    "level": 1,
    "isParent": true
  },
  {
    "id": "18.1",
    "name": "Floor Base Preparation",
    "start": "2027-12-28T00:00:00",
    "end": "2028-02-06T16:00:00",
    "color": "#d97706",
    "level": 2,
    "isParent": true
  },
  {
    "id": "18.1.1",
    "name": "Floor level marking",
    "start": "2027-12-28T00:00:00",
    "end": "2028-01-02T02:00:00",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.1.2",
    "name": "Base cleaning",
    "start": "2028-01-02T02:00:00",
    "end": "2028-01-07T04:00:00",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.1.3",
    "name": "Sand cement screed",
    "start": "2028-01-07T04:00:00",
    "end": "2028-01-27T12:00:00",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.1.4",
    "name": "Slope making for toilet / balcony",
    "start": "2028-01-27T12:00:00",
    "end": "2028-02-06T16:00:00",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2",
    "name": "Tile Work",
    "start": "2028-02-06T16:00:00",
    "end": "2028-03-18T08:00:00",
    "color": "#d97706",
    "level": 2,
    "isParent": true
  },
  {
    "id": "18.2.1",
    "name": "Tile selection / matching",
    "start": "2028-02-06T16:00:00",
    "end": "2028-02-09T16:17:46",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2.2",
    "name": "Tile layout marking",
    "start": "2028-02-09T16:17:46",
    "end": "2028-02-12T16:35:33",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2.3",
    "name": "Floor tile laying",
    "start": "2028-02-12T16:35:33",
    "end": "2028-02-24T17:46:40",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2.4",
    "name": "Wall tile laying",
    "start": "2028-02-24T17:46:40",
    "end": "2028-03-06T06:48:53",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2.5",
    "name": "Skirting tile",
    "start": "2028-03-06T06:48:53",
    "end": "2028-03-10T19:15:33",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2.6",
    "name": "Joint filling",
    "start": "2028-03-10T19:15:33",
    "end": "2028-03-13T19:33:20",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.2.7",
    "name": "Cleaning and polishing",
    "start": "2028-03-13T19:33:20",
    "end": "2028-03-18T08:00:00",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.3",
    "name": "Stair Finish",
    "start": "2028-03-18T08:00:00",
    "end": "2028-04-28T00:00:00",
    "color": "#d97706",
    "level": 2,
    "isParent": true
  },
  {
    "id": "18.3.1",
    "name": "Stair tile / stone finish",
    "start": "2028-03-18T08:00:00",
    "end": "2028-04-09T22:13:20",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.3.2",
    "name": "Nosing finish",
    "start": "2028-04-09T22:13:20",
    "end": "2028-04-18T23:06:40",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "18.3.3",
    "name": "Landing finish",
    "start": "2028-04-18T23:06:40",
    "end": "2028-04-28T00:00:00",
    "color": "#d97706",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19",
    "name": "Door, Window, Grill & Metal Work",
    "start": "2027-12-01T00:00:00",
    "end": "2028-03-25T00:00:00",
    "color": "#7c3aed",
    "level": 1,
    "isParent": true
  },
  {
    "id": "19.1",
    "name": "Door Work",
    "start": "2027-12-01T00:00:00",
    "end": "2028-01-08T08:00:00",
    "color": "#7c3aed",
    "level": 2,
    "isParent": true
  },
  {
    "id": "19.1.1",
    "name": "Door frame fitting",
    "start": "2027-12-01T00:00:00",
    "end": "2027-12-08T16:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.1.2",
    "name": "Shutter fitting",
    "start": "2027-12-08T16:00:00",
    "end": "2027-12-18T06:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.1.3",
    "name": "Hinge fixing",
    "start": "2027-12-18T06:00:00",
    "end": "2027-12-22T02:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.1.4",
    "name": "Lock fitting",
    "start": "2027-12-22T02:00:00",
    "end": "2027-12-25T22:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.1.5",
    "name": "Handle fitting",
    "start": "2027-12-25T22:00:00",
    "end": "2027-12-27T20:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.1.6",
    "name": "Door polish / paint",
    "start": "2027-12-27T20:00:00",
    "end": "2028-01-08T08:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.2",
    "name": "Window Work",
    "start": "2028-01-08T08:00:00",
    "end": "2028-02-15T16:00:00",
    "color": "#7c3aed",
    "level": 2,
    "isParent": true
  },
  {
    "id": "19.2.1",
    "name": "Window frame fitting",
    "start": "2028-01-08T08:00:00",
    "end": "2028-01-21T02:40:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.2.2",
    "name": "Window shutter fitting",
    "start": "2028-01-21T02:40:00",
    "end": "2028-01-31T08:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.2.3",
    "name": "Glass fitting if needed",
    "start": "2028-01-31T08:00:00",
    "end": "2028-02-08T00:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.2.4",
    "name": "Sliding accessories fitting",
    "start": "2028-02-08T00:00:00",
    "end": "2028-02-13T02:40:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.2.5",
    "name": "Handle / lock fitting",
    "start": "2028-02-13T02:40:00",
    "end": "2028-02-15T16:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.3",
    "name": "Grill / Railing / Metal Work",
    "start": "2028-02-15T16:00:00",
    "end": "2028-03-25T00:00:00",
    "color": "#7c3aed",
    "level": 2,
    "isParent": true
  },
  {
    "id": "19.3.1",
    "name": "Window grill fitting",
    "start": "2028-02-15T16:00:00",
    "end": "2028-02-22T23:14:17",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.3.2",
    "name": "Stair railing fitting",
    "start": "2028-02-22T23:14:17",
    "end": "2028-03-03T02:17:08",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.3.3",
    "name": "Balcony railing fitting",
    "start": "2028-03-03T02:17:08",
    "end": "2028-03-10T09:31:25",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.3.4",
    "name": "MS/SS finishing",
    "start": "2028-03-10T09:31:25",
    "end": "2028-03-15T20:57:08",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.3.5",
    "name": "Anti-rust coating",
    "start": "2028-03-15T20:57:08",
    "end": "2028-03-19T12:34:17",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "19.3.6",
    "name": "Final paint",
    "start": "2028-03-19T12:34:17",
    "end": "2028-03-25T00:00:00",
    "color": "#7c3aed",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20",
    "name": "Ceiling & Interior Finish Work",
    "start": "2028-02-26T00:00:00",
    "end": "2028-06-10T00:00:00",
    "color": "#16a34a",
    "level": 1,
    "isParent": true
  },
  {
    "id": "20.1",
    "name": "Ceiling Work",
    "start": "2028-02-26T00:00:00",
    "end": "2028-04-18T12:00:00",
    "color": "#16a34a",
    "level": 2,
    "isParent": true
  },
  {
    "id": "20.1.1",
    "name": "False ceiling layout if needed",
    "start": "2028-02-26T00:00:00",
    "end": "2028-03-04T00:00:00",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.1.2",
    "name": "Frame fixing",
    "start": "2028-03-04T00:00:00",
    "end": "2028-03-18T00:00:00",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.1.3",
    "name": "Board fixing",
    "start": "2028-03-18T00:00:00",
    "end": "2028-04-01T00:00:00",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.1.4",
    "name": "Joint treatment",
    "start": "2028-04-01T00:00:00",
    "end": "2028-04-08T00:00:00",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.1.5",
    "name": "Putty/paint finish",
    "start": "2028-04-08T00:00:00",
    "end": "2028-04-18T12:00:00",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.2",
    "name": "Wood / Decorative Work",
    "start": "2028-04-18T12:00:00",
    "end": "2028-06-10T00:00:00",
    "color": "#16a34a",
    "level": 2,
    "isParent": true
  },
  {
    "id": "20.2.1",
    "name": "Cabinet base work",
    "start": "2028-04-18T12:00:00",
    "end": "2028-05-08T16:36:55",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.2.2",
    "name": "Shelf work",
    "start": "2028-05-08T16:36:55",
    "end": "2028-05-24T20:18:27",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "20.2.3",
    "name": "Decorative panel work if any",
    "start": "2028-05-24T20:18:27",
    "end": "2028-06-09T23:59:59",
    "color": "#16a34a",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21",
    "name": "Putty, Primer & Paint Work",
    "start": "2028-05-06T00:00:00",
    "end": "2028-09-03T00:00:00",
    "color": "#dc2626",
    "level": 1,
    "isParent": true
  },
  {
    "id": "21.1",
    "name": "Surface Preparation",
    "start": "2028-05-06T00:00:00",
    "end": "2028-06-05T00:00:00",
    "color": "#dc2626",
    "level": 2,
    "isParent": true
  },
  {
    "id": "21.1.1",
    "name": "Surface cleaning",
    "start": "2028-05-06T00:00:00",
    "end": "2028-05-10T02:10:54",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.1.2",
    "name": "Crack filling",
    "start": "2028-05-10T02:10:54",
    "end": "2028-05-14T04:21:49",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.1.3",
    "name": "Putty application",
    "start": "2028-05-14T04:21:49",
    "end": "2028-05-27T19:38:10",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.1.4",
    "name": "Sanding",
    "start": "2028-05-27T19:38:10",
    "end": "2028-06-05T00:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.2",
    "name": "Primer Work",
    "start": "2028-06-05T00:00:00",
    "end": "2028-07-05T00:00:00",
    "color": "#dc2626",
    "level": 2,
    "isParent": true
  },
  {
    "id": "21.2.1",
    "name": "Wall primer",
    "start": "2028-06-05T00:00:00",
    "end": "2028-06-15T21:49:05",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.2.2",
    "name": "Ceiling primer",
    "start": "2028-06-15T21:49:05",
    "end": "2028-06-24T02:10:54",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.2.3",
    "name": "Metal primer",
    "start": "2028-06-24T02:10:54",
    "end": "2028-06-29T13:05:27",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.2.4",
    "name": "Wood primer if required",
    "start": "2028-06-29T13:05:27",
    "end": "2028-07-05T00:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.3",
    "name": "Paint Work",
    "start": "2028-07-05T00:00:00",
    "end": "2028-08-04T00:00:00",
    "color": "#dc2626",
    "level": 2,
    "isParent": true
  },
  {
    "id": "21.3.1",
    "name": "First coat paint",
    "start": "2028-07-05T00:00:00",
    "end": "2028-07-14T00:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.3.2",
    "name": "Second coat paint",
    "start": "2028-07-14T00:00:00",
    "end": "2028-07-23T00:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.3.3",
    "name": "Final coat paint",
    "start": "2028-07-23T00:00:00",
    "end": "2028-07-30T12:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.3.4",
    "name": "Touch-up work",
    "start": "2028-07-30T12:00:00",
    "end": "2028-08-04T00:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.4",
    "name": "Final Paint",
    "start": "2028-08-04T00:00:00",
    "end": "2028-09-03T00:00:00",
    "color": "#dc2626",
    "level": 2,
    "isParent": true
  },
  {
    "id": "21.4.1",
    "name": "Final paint coat",
    "start": "2028-08-04T00:00:00",
    "end": "2028-08-21T03:25:42",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "21.4.2",
    "name": "Patch repair and touch-up",
    "start": "2028-08-21T03:25:42",
    "end": "2028-09-03T00:00:00",
    "color": "#dc2626",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22",
    "name": "Final Electrical Work",
    "start": "2028-08-07T00:00:00",
    "end": "2028-11-05T00:00:00",
    "color": "#2563eb",
    "level": 1,
    "isParent": true
  },
  {
    "id": "22.1",
    "name": "Wiring & Distribution",
    "start": "2028-08-07T00:00:00",
    "end": "2028-09-21T00:00:00",
    "color": "#2563eb",
    "level": 2,
    "isParent": true
  },
  {
    "id": "22.1.1",
    "name": "Wire pulling",
    "start": "2028-08-07T00:00:00",
    "end": "2028-08-26T16:30:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.1.2",
    "name": "Circuit labeling",
    "start": "2028-08-26T16:30:00",
    "end": "2028-09-01T07:30:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.1.3",
    "name": "DB board installation",
    "start": "2028-09-01T07:30:00",
    "end": "2028-09-09T18:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.1.4",
    "name": "MCB / breaker fixing",
    "start": "2028-09-09T18:00:00",
    "end": "2028-09-15T09:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.1.5",
    "name": "Earthing connection",
    "start": "2028-09-15T09:00:00",
    "end": "2028-09-21T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.2",
    "name": "Fixture Installation",
    "start": "2028-09-21T00:00:00",
    "end": "2028-11-05T00:00:00",
    "color": "#2563eb",
    "level": 2,
    "isParent": true
  },
  {
    "id": "22.2.1",
    "name": "Switch fitting",
    "start": "2028-09-21T00:00:00",
    "end": "2028-09-30T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.2.2",
    "name": "Socket fitting",
    "start": "2028-09-30T00:00:00",
    "end": "2028-10-06T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.2.3",
    "name": "Light fitting",
    "start": "2028-10-06T00:00:00",
    "end": "2028-10-18T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.2.4",
    "name": "Fan fitting",
    "start": "2028-10-18T00:00:00",
    "end": "2028-10-27T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.2.5",
    "name": "Exhaust fan fitting",
    "start": "2028-10-27T00:00:00",
    "end": "2028-11-02T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "22.2.6",
    "name": "Bell / calling system fitting",
    "start": "2028-11-02T00:00:00",
    "end": "2028-11-05T00:00:00",
    "color": "#2563eb",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23",
    "name": "Final Plumbing & Sanitary Work",
    "start": "2028-08-07T00:00:00",
    "end": "2028-10-28T00:00:00",
    "color": "#9333ea",
    "level": 1,
    "isParent": true
  },
  {
    "id": "23.1",
    "name": "Plumbing Fixtures",
    "start": "2028-08-07T00:00:00",
    "end": "2028-09-17T00:00:00",
    "color": "#9333ea",
    "level": 2,
    "isParent": true
  },
  {
    "id": "23.1.1",
    "name": "Basin fitting",
    "start": "2028-08-07T00:00:00",
    "end": "2028-08-14T05:38:49",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.1.2",
    "name": "Commode fitting",
    "start": "2028-08-14T05:38:49",
    "end": "2028-08-23T21:10:35",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.1.3",
    "name": "Shower fitting",
    "start": "2028-08-23T21:10:35",
    "end": "2028-08-28T16:56:28",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.1.4",
    "name": "Tap fitting",
    "start": "2028-08-28T16:56:28",
    "end": "2028-09-02T12:42:21",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.1.5",
    "name": "Sink fitting",
    "start": "2028-09-02T12:42:21",
    "end": "2028-09-07T08:28:14",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.1.6",
    "name": "Water closet accessories",
    "start": "2028-09-07T08:28:14",
    "end": "2028-09-12T04:14:07",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.1.7",
    "name": "Mirror and bathroom accessories",
    "start": "2028-09-12T04:14:07",
    "end": "2028-09-16T23:59:59",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "23.2",
    "name": "Sanitary Finalization",
    "start": "2028-09-17T00:00:00",
    "end": "2028-10-28T00:00:00",
    "color": "#9333ea",
    "level": 2,
    "isParent": true
  },
  {
    "id": "23.2.1",
    "name": "Final line cleaning",
    "start": "2028-09-17T00:00:00",
    "end": "2028-10-28T00:00:00",
    "color": "#9333ea",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24",
    "name": "External Development Works",
    "start": "2028-07-30T00:00:00",
    "end": "2028-11-29T00:00:00",
    "color": "#15803d",
    "level": 1,
    "isParent": true
  },
  {
    "id": "24.1",
    "name": "Boundary & Site Works",
    "start": "2028-07-30T00:00:00",
    "end": "2028-08-29T12:00:00",
    "color": "#15803d",
    "level": 2,
    "isParent": true
  },
  {
    "id": "24.1.1",
    "name": "Boundary wall construction",
    "start": "2028-07-30T00:00:00",
    "end": "2028-08-07T21:30:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.1.2",
    "name": "Boundary plaster / finish",
    "start": "2028-08-07T21:30:00",
    "end": "2028-08-12T23:30:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.1.3",
    "name": "Main gate fitting",
    "start": "2028-08-12T23:30:00",
    "end": "2028-08-15T12:30:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.1.4",
    "name": "Guard room if needed",
    "start": "2028-08-15T12:30:00",
    "end": "2028-08-21T21:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.1.5",
    "name": "Site paving / walkway",
    "start": "2028-08-21T21:00:00",
    "end": "2028-08-29T12:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.2",
    "name": "Drainage & Sewer",
    "start": "2028-08-29T12:00:00",
    "end": "2028-09-29T00:00:00",
    "color": "#15803d",
    "level": 2,
    "isParent": true
  },
  {
    "id": "24.2.1",
    "name": "Surface drain construction",
    "start": "2028-08-29T12:00:00",
    "end": "2028-09-11T05:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.2.2",
    "name": "Inspection chamber",
    "start": "2028-09-11T05:00:00",
    "end": "2028-09-18T20:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.2.3",
    "name": "Sewer line connection",
    "start": "2028-09-18T20:00:00",
    "end": "2028-09-23T22:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.2.4",
    "name": "Rainwater line connection",
    "start": "2028-09-23T22:00:00",
    "end": "2028-09-29T00:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.3",
    "name": "Water & Utility Connection",
    "start": "2028-09-29T00:00:00",
    "end": "2028-10-29T12:00:00",
    "color": "#15803d",
    "level": 2,
    "isParent": true
  },
  {
    "id": "24.3.1",
    "name": "Water supply connection",
    "start": "2028-09-29T00:00:00",
    "end": "2028-10-04T13:05:27",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.3.2",
    "name": "Pump line connection",
    "start": "2028-10-04T13:05:27",
    "end": "2028-10-10T02:10:54",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.3.3",
    "name": "Underground reservoir connection",
    "start": "2028-10-10T02:10:54",
    "end": "2028-10-15T15:16:21",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.3.4",
    "name": "Overhead tank connection",
    "start": "2028-10-15T15:16:21",
    "end": "2028-10-21T04:21:49",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.3.5",
    "name": "Electricity final connection",
    "start": "2028-10-21T04:21:49",
    "end": "2028-10-29T11:59:59",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.4",
    "name": "Outdoor Finish",
    "start": "2028-10-29T12:00:00",
    "end": "2028-11-29T00:00:00",
    "color": "#15803d",
    "level": 2,
    "isParent": true
  },
  {
    "id": "24.4.1",
    "name": "External plaster repair",
    "start": "2028-10-29T12:00:00",
    "end": "2028-11-05T00:51:25",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.4.2",
    "name": "Outdoor paint",
    "start": "2028-11-05T00:51:25",
    "end": "2028-11-13T18:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.4.3",
    "name": "Driveway / yard finishing",
    "start": "2028-11-13T18:00:00",
    "end": "2028-11-22T11:08:34",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  },
  {
    "id": "24.4.4",
    "name": "Cleaning of surrounding area",
    "start": "2028-11-22T11:08:34",
    "end": "2028-11-29T00:00:00",
    "color": "#15803d",
    "level": 3,
    "isParent": false
  }
];
