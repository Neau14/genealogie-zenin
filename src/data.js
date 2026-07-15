export const familyTree = {
  name: "???",
  id: "1",
  children: [
    {
      name: "???",
      id: "2",
      children: [
        { name: "Oroshi Zenin", id: "3" },
        { name: "Sourail Zenin", id: "4" },
        { name: "Fuko Zenin", id: "5" },
        {
          name: "Shinra Zenin",
          id: "6",
          children: [
            { name: "Arel Zenin", id: "7" },
            {
              name: "Zaheen Zenin",
              id: "8",
              photo: "/zaheen.png",
              children: [
                {
                  name: "Ryu Zenin",
                  id: "9",
                  children: [{ name: "???", id: "10" }]
                },
                {
                  name: "Aito Zenin",
                  id: "11",
                  children: [{ name: "Yaiko Zenin", id: "12" }]
                },
                {
                  name: "Zed Zenin",
                  id: "13",
                  photo: "/zed.png",
                  children: [{ name: "Shinjiki Zenin", id: "14" }]
                }
              ]
            },
            { name: "Shu Zenin", id: "15" },
            { name: "Jiro Zenin", id: "16" }
          ]
        }
      ]
    },
    {
      name: "Kyoraku Zenin",
      id: "17",
      children: [
        { name: "Wa Zenin", id: "18" },
        { name: "Noroi Zenin", id: "19" },
        { name: "???", id: "20" }
      ]
    },
    {
      name: "Hidden",
      id: "hidden-1",
      isHidden: true,
      children: [
        {
          name: "Mei Zenin",
          id: "21",
          partner: "Kyojin Zenin",
          children: [
            {
              name: "???",
              id: "22",
              children: [
                { name: "???", id: "23" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
