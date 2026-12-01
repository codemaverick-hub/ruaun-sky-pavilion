// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
// Suno workspaces: "Ru'Aun Sky Harp" (ethereal harp / celestial ambient) and "Tu'Lia Nocturnes" (gentle neo-classical).
window.ALBUMS = {
  "Ru'Aun Sky Harp (Side A)": [
    "01 Moon Over the Sea of Clouds.mp3",
    "02 Pavilion of Pale Stone.mp3",
    "03 Waterfalls Into the Sky.mp3",
    "04 Crystal Light.mp3",
    "05 The Gate of the Gods.mp3",
    "06 Bridges of Light.mp3",
    "07 Ivy on the Ancient Domes.mp3",
    "08 Wind Over the Floating Isles.mp3",
    "09 A Knight at Rest.mp3",
    "10 Last Star Before Dawn.mp3"
  ],
  "Ru'Aun Sky Harp (Side B)": [
    "01 Moon Over the Sea of Clouds.mp3",
    "02 Pavilion of Pale Stone.mp3",
    "03 Waterfalls Into the Sky.mp3",
    "04 Crystal Light.mp3",
    "05 The Gate of the Gods.mp3",
    "06 Bridges of Light.mp3",
    "07 Ivy on the Ancient Domes.mp3",
    "08 Wind Over the Floating Isles.mp3",
    "09 A Knight at Rest.mp3",
    "10 Last Star Before Dawn.mp3"
  ],
  "Tu'Lia Nocturnes (Side A)": [
    "01 Hymn of the Sky Islands.mp3",
    "02 Vigil at the Amphitheater.mp3",
    "03 Requiem for the First Ones.mp3",
    "04 Pride Laid Down.mp3",
    "05 Prayer to the Crystals.mp3",
    "06 Shrine Above the Clouds.mp3",
    "07 Cloudsea Elegy.mp3",
    "08 Five Lights.mp3",
    "09 Moonlit Cloister.mp3",
    "10 Dawn on the Floating Gardens.mp3"
  ],
  "Tu'Lia Nocturnes (Side B)": [
    "01 Hymn of the Sky Islands.mp3",
    "02 Vigil at the Amphitheater.mp3",
    "03 Requiem for the First Ones.mp3",
    "04 Pride Laid Down.mp3",
    "05 Prayer to the Crystals.mp3",
    "06 Shrine Above the Clouds.mp3",
    "07 Cloudsea Elegy.mp3",
    "08 Five Lights.mp3",
    "09 Moonlit Cloister.mp3",
    "10 Dawn on the Floating Gardens.mp3"
  ]
};

window.TRACKS = [];

// Suno song ids (private songs; suno.com/embed/<id> plays them for anyone). sec = song length.
window.SUNO = {
  "Ru'Aun Sky Harp (Side A)": [
    {
      "title": "Moon Over the Sea of Clouds",
      "id": "a3a98f86-ab9d-4a59-843e-2e3919d8bb21",
      "sec": 204
    },
    {
      "title": "Pavilion of Pale Stone",
      "id": "d397f43e-20c4-4c14-8980-f93d7102bc83",
      "sec": 207
    },
    {
      "title": "Waterfalls Into the Sky",
      "id": "5436638c-a8d6-4256-9b68-ccb3b8148e9b",
      "sec": 209
    },
    {
      "title": "Crystal Light",
      "id": "a19158ad-cb23-4f76-b3e0-9eebe2c40597",
      "sec": 214
    },
    {
      "title": "The Gate of the Gods",
      "id": "c396701a-124e-4a7a-b54e-caa0d4208c6a",
      "sec": 210
    },
    {
      "title": "Bridges of Light",
      "id": "274166b0-b498-4d3e-acc5-303c1e2ad158",
      "sec": 189
    },
    {
      "title": "Ivy on the Ancient Domes",
      "id": "5a05f260-07cb-4143-8a6a-c57f47ef8636",
      "sec": 210
    },
    {
      "title": "Wind Over the Floating Isles",
      "id": "e19b8036-46c5-48de-9d11-40119f742c33",
      "sec": 228
    },
    {
      "title": "A Knight at Rest",
      "id": "9c3181d7-1abb-4e6f-a9fd-44ecbe4b8414",
      "sec": 208
    },
    {
      "title": "Last Star Before Dawn",
      "id": "96fcd737-5134-40c4-81e5-501226072852",
      "sec": 193
    }
  ],
  "Ru'Aun Sky Harp (Side B)": [
    {
      "title": "Moon Over the Sea of Clouds",
      "id": "07b88484-c9da-4a42-a5d8-6381e1f60610",
      "sec": 207
    },
    {
      "title": "Pavilion of Pale Stone",
      "id": "6043b71a-1847-47d8-b833-701da24bf9c6",
      "sec": 194
    },
    {
      "title": "Waterfalls Into the Sky",
      "id": "4bfe3053-feca-4a0a-bd19-966a457b61b0",
      "sec": 224
    },
    {
      "title": "Crystal Light",
      "id": "7777a7b7-434e-4a0e-b215-5025fb08c08c",
      "sec": 233
    },
    {
      "title": "The Gate of the Gods",
      "id": "09b687d0-35f5-46c8-a97e-8f8a7514e14b",
      "sec": 209
    },
    {
      "title": "Bridges of Light",
      "id": "698d7a5d-3d2a-4e66-b1a8-9e1596e9951d",
      "sec": 198
    },
    {
      "title": "Ivy on the Ancient Domes",
      "id": "312cbe8c-fb61-46d3-914b-3daac086742a",
      "sec": 215
    },
    {
      "title": "Wind Over the Floating Isles",
      "id": "8b8f21f7-62cc-4387-b5e5-db686927f619",
      "sec": 213
    },
    {
      "title": "A Knight at Rest",
      "id": "a2743c8d-cf8e-4c59-86f8-43829300f787",
      "sec": 214
    },
    {
      "title": "Last Star Before Dawn",
      "id": "fdf0857e-1a32-4c17-8b2e-2779e8672b31",
      "sec": 217
    }
  ],
  "Tu'Lia Nocturnes (Side A)": [
    {
      "title": "Hymn of the Sky Islands",
      "id": "f7a8282d-daa6-40c8-b6a0-715486b9f3f2",
      "sec": 193
    },
    {
      "title": "Vigil at the Amphitheater",
      "id": "9734a76b-7c60-4bdf-9d81-b73f0048dcbc",
      "sec": 183
    },
    {
      "title": "Requiem for the First Ones",
      "id": "8c71152f-2b4b-4581-bec0-0de4d3b82c96",
      "sec": 185
    },
    {
      "title": "Pride Laid Down",
      "id": "725789e0-386a-4ca4-8ae1-2b99a96aeec6",
      "sec": 182
    },
    {
      "title": "Prayer to the Crystals",
      "id": "7fe8a61b-4bc8-4b8b-b2bd-6df4afe44600",
      "sec": 198
    },
    {
      "title": "Shrine Above the Clouds",
      "id": "6e3f219b-1099-4176-92a6-e9c927c11e53",
      "sec": 194
    },
    {
      "title": "Cloudsea Elegy",
      "id": "1f85ca25-6b47-416a-aeeb-cd05b491de5c",
      "sec": 183
    },
    {
      "title": "Five Lights",
      "id": "cf5ce413-fe79-4a5d-a8aa-c4ad86874fb7",
      "sec": 159
    },
    {
      "title": "Moonlit Cloister",
      "id": "eb1b6ecc-5d09-40ef-93ee-85813c42afa2",
      "sec": 193
    },
    {
      "title": "Dawn on the Floating Gardens",
      "id": "ac14fa94-771f-43e5-b562-6f79f7eca45e",
      "sec": 185
    }
  ],
  "Tu'Lia Nocturnes (Side B)": [
    {
      "title": "Hymn of the Sky Islands",
      "id": "20f296d0-18ba-4f11-b57e-8deb59930667",
      "sec": 179
    },
    {
      "title": "Vigil at the Amphitheater",
      "id": "ac81259c-b24a-4a15-a143-61dcee3ef0ee",
      "sec": 190
    },
    {
      "title": "Requiem for the First Ones",
      "id": "9a04aae4-0777-4d40-a6e1-826b1b1d7959",
      "sec": 213
    },
    {
      "title": "Pride Laid Down",
      "id": "10df9faa-5794-4aeb-99c4-7f4fa75a2c32",
      "sec": 149
    },
    {
      "title": "Prayer to the Crystals",
      "id": "ca240820-e733-4924-b907-7ea57dc10731",
      "sec": 169
    },
    {
      "title": "Shrine Above the Clouds",
      "id": "4f212521-69a3-488e-acdc-5c969330c3de",
      "sec": 187
    },
    {
      "title": "Cloudsea Elegy",
      "id": "22856d74-cddf-4776-88c8-7641100b7645",
      "sec": 167
    },
    {
      "title": "Five Lights",
      "id": "769b5ee2-63a5-4aa2-9efc-92ed7160249d",
      "sec": 158
    },
    {
      "title": "Moonlit Cloister",
      "id": "acbdf30d-3c7c-4056-886e-d8fd0592e00d",
      "sec": 192
    },
    {
      "title": "Dawn on the Floating Gardens",
      "id": "77370d73-7e49-44e1-9141-a5bd7eff28b0",
      "sec": 195
    }
  ]
};

// Private Suno playlists (suno.com/playlist/<id>). Suno lists them newest-first.
window.SUNO_PLAYLISTS = {
  "Ru'Aun Sky Harp (Side A)": "ccad90a9-3ec5-4a3c-89c8-2fb1a1b4349c",
  "Ru'Aun Sky Harp (Side B)": "0745b938-3b17-4031-831e-8e2ca555f0e1",
  "Tu'Lia Nocturnes (Side A)": "82122c48-c6e0-42f5-b555-eaccfd6fc488",
  "Tu'Lia Nocturnes (Side B)": "c06b12bb-e56d-459b-a31c-756a8bd8829c"
};
