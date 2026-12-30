export default (parent) => {
  // heading
  const header = document.createElement("h1");
  header.innerText = "Optimised Nutrition Restaurant";

  // summary paragraph
  const summary = document.createElement("p");
  summary.innerText = "Your number one spot for scientifically engineered human nutrition. Where every single Macro and Micro-nutrient has been carefully customised to fit your very biological needs.";

  // Trading hours div
  const hoursDiv = document.createElement("div");
  const hoursHeading = document.createElement("h3");
  const p1 = document.createElement("p");
  const p2 = document.createElement("p");
  const p3 = document.createElement("p");
  hoursHeading.innerText = "Trading Hours";
  p1.innerText = "Monday - Friday: 6am - 8pm";
  p2.innerText = "Saturday * Sunday: 8am - 6pm";
  p3.innerText = "Public Holidays: Closed";
  hoursDiv.append(hoursHeading, p1, p2, p3);

  // location div
  const locationDiv = document.createElement("div");
  const locationHeading = document.createElement("h3");
  const locationPar = document.createElement("p");
  locationHeading.innerText = "Location";
  locationPar.innerText = "123 Sesame Street, Takalani, Earth";
  locationDiv.append(locationHeading, locationPar);

  parent.append(header, summary, hoursDiv, locationDiv);
};
