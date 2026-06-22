const VALID_SERVICES = ["delivery", "pick-up", "payment"];

function validateLead(input) {
  const errors = {};

  const name = input.name?.trim();
  const email = input.email?.trim();
  const mobile = input.mobile?.trim();
  const postcode = input.postcode?.trim();
  const services = input.services;

  if (!name) {
    errors.name = "Name is required.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Email must be valid.";
  }

  if (!mobile) {
    errors.mobile = "Mobile is required.";
  } else if (!/^[0-9 +()-]{8,15}$/.test(mobile)) {
    errors.mobile = "Mobile must be a valid phone number.";
  }

  if (!postcode) {
    errors.postcode = "Postcode is required.";
  } else if (!/^\d{4}$/.test(postcode)) {
    errors.postcode = "Postcode must be 4 digits.";
  }

  if (!Array.isArray(services) || services.length === 0) {
    errors.services = "Select at least one service.";
  } else {
    const invalidServices = services.filter(
      (service) => !VALID_SERVICES.includes(service),
    );

    if (invalidServices.length > 0) {
      errors.services = "One or more selected services are invalid.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    value: {
      name,
      email,
      mobile,
      postcode,
      services,
    },
  };
}

module.exports = {
  VALID_SERVICES,
  validateLead,
};
