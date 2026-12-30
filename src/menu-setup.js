export default (parent) => {
  const heading = document.createElement("h1");
  heading.innerText = "Our Human Friendly Menu";

  const intro = document.createElement("p");
  intro.innerText = "Every scoop is scientifically engineered, lab-verified, and 100% complete nutrition. No substitutions. No apologies.";

  const itemsHeading = document.createElement("h3");
  itemsHeading.innerText = "Signature Scoops";

  const item1Name = document.createElement("h4");
  item1Name.innerText = "The Original — $4.50";
  const item1Description = document.createElement("p");
  item1Description.innerText = "Our classic nutrient-complete brown pellet. Everything your body needs, nothing your taste buds asked for.";

  const item2Name = document.createElement("h4");
  item2Name.innerText = "The Green One — $4.80";
  const item2Description = document.createElement("p");
  item2Description.innerText = "Pellets dyed green for no nutritional reason whatsoever. Now with \"vegetables.\"";

  const item3Name = document.createElement("h4");
  item3Name.innerText = "Wet Food — $5.50";
  const item3Description = document.createElement("p");
  item3Description.innerText = "Our pellets hydrated into a moist paste. Texture described by our lab as \"technically edible.\"";

  parent.append(
    heading,
    intro,
    itemsHeading,
    item1Name,
    item1Description,
    item2Name,
    item2Description,
    item3Name,
    item3Description
  );
};
