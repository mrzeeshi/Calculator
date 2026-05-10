  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll("button");

  let expression = "";

  buttons.forEach((button) => {

    button.addEventListener("click", () => {

      const value = button.innerText;

      // Clear button
      if (value === "C") {
        expression = "";
        display.value = "";
      }

      // Equal button
      else if (value === "=") {

        try {
          expression = eval(expression).toString();
          display.value = expression;
        }

        catch (error) {
          display.value = "Error";
          expression = "";
        }
      }

      // Other buttons
      else {
        expression += value;
        display.value = expression;
      }

    });

  });
