export default (parent) => {
  const heading = document.createElement("h1");
  heading.innerText = "About Optimised Nutrition";

  const aboutPar = document.createElement("p");
  aboutPar.innerText = "Optimised Nutrition is the world's first restaurant to treat eating like the engineering problem it is. We've eliminated the guesswork, the chewing, and the joy, serving instead a perfectly balanced, lab-verified scoop of nutrient-dense human kibble. Every bite contains exactly what your biology needs — nothing more, nothing less, and nothing resembling a meal. Not dog food. Human food, optimised. Please chew responsibly.";

  parent.append(heading, aboutPar);
};
