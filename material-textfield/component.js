import { WebComponent } from "../webcomp/dist/webcomp.js";

const materialTextField = new WebComponent("mt-textfield", (template, styles, lib) => {
  const { property, callback, state, reference } = lib.component;
  const { div, label, input } = lib.dom;

  const leadingIcon = property("leadingicon");
  const trailingicon = property("trailingicon");
  const fieldLabel = property("label");
  const value = property("value");

  const leadingIconIndicator = state("withLeadingIcon", { on: "leading-icon" });
  const trailingIconIndicator = state("withTrailingIcon", { on: "trailing-icon" });

  const isPopulated = state("isPopulated", { on: "state-populated" });

  template(
    div({ className: ["cont", leadingIconIndicator, trailingIconIndicator, isPopulated] },
      div({ className: "eai" }),
      div({ className: "fai" }),
      div({ className: "material-symbols-rounded li" }, leadingIcon),
      div({ className: "material-symbols-rounded ti", onClick: callback("trailingIconClick") }, trailingicon),
      label({ className: "label" }, fieldLabel),
      input({ type: "text", className: "field", value: value, autocomplete: "off", onBlur: callback("handleFieldBlur"), ref: reference("field")})
    )
  );

  styles({ 
    "mt-textfield": {
        display: "inline-block"
      },
      ".cont": {
        display: "block",
        position: "relative",
        height: "56px",
        minWidth: "300px",
        borderRadius: "4px",
        fontFamily: "Roboto",
      },
      "mt-textfield[type='filled'] .cont": {
        backgroundColor: "#E6E0E9",
        borderBottomLeftRadius: "0px",
        borderBottomRightRadius: "0px",
      },
      "mt-textfield[type='filled'] .eai": {
        position: "absolute",
        left: "0px",
        right: "0px",
        bottom: "0px",
        borderTop: "1px solid black",
      },
      "mt-textfield[type='filled'] .fai": {
        bottom: "0px",
        borderTop: "0px solid #6750A4",
        transition: "border-top-width ease-in-out .15s",
      },
      "mt-textfield[type='filled'] .cont:focus-within .fai": {
        borderTopWidth: "3px",
      },
      "mt-textfield .field": {
        padding: "0px",
        position: "absolute",
        bottom: "8px",
        left: "16px",
        border: "none",
        outline: "none",
        background: "none",
      },
      "mt-textfield .label": {
        position: "absolute",
        top: "16px",
        left: "16px",
        right: "16px",
        lineHeight: "24px",
        fontSize: "16px",
        color: "#49454F",
        userSelect: "none",
        transition: "height ease-in-out .15s, font-size ease-in-out .15s, top ease-in-out .15s",
      },
      "mt-textfield .cont.leading-icon .label, mt-textfield .cont.leading-icon .field": {
        left: "52px",
      },
      "mt-textfield .cont.trailing-icon .label, mt-textfield .cont.trailing-icon .field": {
        right: "52px",
      },
      "mt-textfield[type='filled'] .cont.state-populated .label, mt-textfield[type='filled'] .cont:focus-within .label": {
        lineHeight: "16px",
        fontSize: "12px",
        top: "8px",
      },
      "mt-textfield .cont:focus-within .label": {
        color: "#6750A4",
      },
      "mt-textfield .cont .field": {
        display: "inline-block",
        position: "absolute",
        fontFamily: "Roboto",
        lineHeight: "24px",
        fontSize: "16px",
        color: "#1D1B20",
        bottom: "16px",
        left: "16px",
        right: "16px",
        transition: "bottom ease-in-out .15s",
      },
      "mt-textfield[type='filled'] .cont.state-populated .field, mt-textfield[type='filled'] .cont:focus-within .field": {
        bottom: "8px",
      },
      "mt-textfield .cont.leading-icon.state-populated .field, mt-textfield .cont.leading-icon:focus-within .field": {
        left: "52px",
      },
      "mt-textfield .cont .li, mt-textfield .cont .ti": {
        color: "#49454F",
        userSelect: "none",
      },
      "mt-textfield .cont .ti": {
        cursor: "pointer",
      },
      "mt-textfield .cont.leading-icon .li": {
        position: "absolute",
        left: "12px",
        top: "16px",
      },
      "mt-textfield .cont.trailing-icon .ti": {
        position: "absolute",
        right: "12px",
        top: "16px",
      },
      "mt-textfield .cont .fai": {
        position: "absolute",
        left: "0px",
        right: "0px",
      },
      "mt-textfield[type='outlined'] .cont .fai": {
        top: "0px",
        bottom: "0px",
        borderRadius: "4px",
        border: "1px solid #79747E",
        transition: "border-color ease-in-out 0.15s, border-width ease-in-out 0.15s",
      },
      "mt-textfield[type='outlined'] .cont .label": {
        transition: "top ease-in-out .15s, left ease-in-out .15s, font-size ease-in-out 0.15s, padding ease-in-out 0.15s",
      },
      "mt-textfield[type='outlined'] .cont:focus-within .fai": {
        borderWidth: "3px",
        borderColor: "#6750A4",
      },
      "mt-textfield[type='outlined'] .cont.state-populated .label, mt-textfield[type='outlined'] .cont:focus-within .label": {
        left: "12px",
        padding: "0px 4px",
        lineHeight: "16px",
        fontSize: "12px",
        top: "-8px",
        backgroundColor: "white",
        right: "unset",
      }
    });
});

materialTextField.setCallbackValue("trailingIconClick", function() {
  this.getReference("field").value = "";
  this.setStateOff("isPopulated");
});

materialTextField.watchProperty("value", function() {
  this.setStateOn("isPopulated");
});

materialTextField.watchProperty("leadingicon", function() {
  this.setStateOn("withLeadingIcon");
});

materialTextField.watchProperty("trailingicon", function() {
  this.setStateOn("withTrailingIcon");
});

materialTextField.setCallbackValue("handleFieldBlur", function(event) {
  const self = event.target;
  if (self.value.length > 0)
    self.parentElement.classList.add("state-populated");
    // this.setStateOn("isPopulated");
  else
    self.parentElement.classList.remove("state-populated");
    // this.setStateOff("isPopulated");
});

materialTextField.register();