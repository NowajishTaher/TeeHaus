document.addEventListener('DOMContentLoaded', () => {
  const designsGrid = document.getElementById('designsGrid');


  const featuredDesigns = [
    {
      id: 1,
      name: "Change",
      artist: "Designer 1",
      price: 480,
      imageUrl: "images/design1.jpg"
    },
    {
      id: 2,
      name: "Starry Sky",
      artist: "Designer 2",
      price: 480,
      imageUrl: "images/design2.jpg"
    },
    {
      id: 3,
      name: "Chaos",
      artist: "Designer 3",
      price: 400,
      imageUrl: "images/design3.jpg"
    },
    {
      id: 4,
      name: "Travel to Find Yourself",
      artist: "Designer 4",
      price: 350,
      imageUrl: "images/design4.jpg"
    },
    {
      id: 5,
      name: "Travel",
      artist: "Designer 5",
      price: 400,
      imageUrl: "images/design5.jpg"
    },
    {
      id: 6,
      name: "Psychotic",
      artist: "Designer 6",
      price: 480,
      imageUrl: "images/design6.jpg"
    },
    {
      id: 7,
      name: "Deen Over Dunya",
      artist: "Designer 7",
      price: 350,
      imageUrl: "images/design7.jpg"
    },
    {
      id: 8,
      name: "Don't Need Reason",
      artist: "Designer 8",
      price: 480,
      imageUrl: "images/design8.jpg"
    },
    {
      id: 9,
      name: "Wave Grid",
      artist: "Designer 9",
      price: 400,
      imageUrl: "images/design9.jpg"
    },
    {
      id: 10,
      name: "Ocean View",
      artist: "Designer 10",
      price: 480,
      imageUrl: "images/design10.jpg"
    },
    {
      id: 11,
      name: "Abstract Dreams",
      artist: "Designer 11",
      price: 350,
      imageUrl: "images/design11.jpg"
    },
    {
      id: 12,
      name: "Pixel Jungle",
      artist: "Designer 12",
      price: 480,
      imageUrl: "images/design12.jpg"
    },
    {
      id: 13,
      name: "Solar Flare",
      artist: "Designer 13",
      price: 400,
      imageUrl: "images/design13.jpg"
    },
    {
      id: 14,
      name: "Sky Dust",
      artist: "Designer 14",
      price: 480,
      imageUrl: "images/design14.jpg"
    },
    {
      id: 15,
      name: "Electric Flow",
      artist: "Designer 15",
      price: 480,
      imageUrl: "images/design15.jpg"
    },
    {
      id: 16,
      name: "Cosmic Shift",
      artist: "Designer 16",
      price: 400,
      imageUrl: "images/design16.jpg"
    }
  ];

  function createDesignCard(design) {
    const card = document.createElement('div');
    card.classList.add('design-card');
    card.innerHTML = `
      <img src="${design.imageUrl}" alt="${design.name}">
      <div class="design-info">
        <h3>${design.name}</h3>
        <p>By ${design.artist}</p>
        <p class="price">৳${design.price}</p>
      </div>
    `;
    return card;
  }

  featuredDesigns.forEach(design => {
    const card = createDesignCard(design);
    designsGrid.appendChild(card);
  });

  const exploreButton = document.querySelector('.hero .btn-primary');
  exploreButton.addEventListener('click', () => {
    const target = document.getElementById('featured');
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
