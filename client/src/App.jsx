import { useEffect, useState } from "react";
import { createLead, getLeads } from "./api";
import "./App.css";

const SERVICES = ["delivery", "pick-up", "payment"];

const initialForm = {
  name: "",
  email: "",
  mobile: "",
  postcode: "",
  services: [],
};

function validateForm(form) {
  const errors = {};

  const name = form.name?.trim();
  const email = form.email?.trim();
  const mobile = form.mobile?.trim();
  const postcode = form.postcode?.trim();
  const services = form.services;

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

  if (services.length === 0) {
    errors.services = "Select at least one service.";
  }
  return errors;
}

function App() {
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [leads, setLeads] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingLeads, setIsLoadingLeads] = useState(true);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState("");

  async function loadLeads(service = selectedFilter) {
    setIsLoadingLeads(true);
    setLoadError("");

    try {
      const data = await getLeads(service);
      setLeads(data);
    } catch {
      setLoadError("Could not load leads. Please try again.");
    } finally {
      setIsLoadingLeads(false);
    }
  }

  useEffect(() => {
    let ignore = false;

    async function loadInitialLeads() {
      try {
        const data = await getLeads("");

        if (!ignore) {
          setLeads(data);
        }
      } catch {
        if (!ignore) {
          setLoadError("Could not load leads. Please try again.");
        }
      } finally {
        if (!ignore) {
          setIsLoadingLeads(false);
        }
      }
    }

    loadInitialLeads();

    return () => {
      ignore = true;
    };
  }, []);

  function updateField(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function toggleService(service) {
    setForm((current) => {
      const alreadySelected = current.services.includes(service);

      return {
        ...current,
        services: alreadySelected
          ? current.services.filter((item) => item !== service)
          : [...current.services, service],
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    const errors = validateForm(form);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }
    setIsSubmitting(true);

    try {
      await createLead({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
        postcode: form.postcode.trim(),
      });

      setForm(initialForm);
      setFieldErrors({});
      setMessage("Expression of interest submitted successfully.");
      await loadLeads(selectedFilter);
    } catch (error) {
      setFieldErrors(error.errors || {});
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleFilterChange(event) {
    const service = event.target.value;
    setSelectedFilter(service);
    await loadLeads(service);
  }

  return (
    <main className="container">
      <section className="card">
        <h1>Brighte Eats</h1>
        <p>Register your interest in Brighte Eats services.</p>

        <form onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              disabled={isSubmitting}
            />
            {fieldErrors.name && (
              <span className="error">{fieldErrors.name}</span>
            )}
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              disabled={isSubmitting}
            />
            {fieldErrors.email && (
              <span className="error">{fieldErrors.email}</span>
            )}
          </label>

          <label>
            Mobile
            <input
              name="mobile"
              value={form.mobile}
              onChange={updateField}
              disabled={isSubmitting}
            />
            {fieldErrors.mobile && (
              <span className="error">{fieldErrors.mobile}</span>
            )}
          </label>

          <label>
            Postcode
            <input
              name="postcode"
              value={form.postcode}
              onChange={updateField}
              disabled={isSubmitting}
            />
            {fieldErrors.postcode && (
              <span className="error">{fieldErrors.postcode}</span>
            )}
          </label>

          <fieldset>
            <legend>Services</legend>
            {SERVICES.map((service) => (
              <label key={service} className="checkbox">
                <input
                  type="checkbox"
                  checked={form.services.includes(service)}
                  onChange={() => toggleService(service)}
                  disabled={isSubmitting}
                />
                {service}
              </label>
            ))}
            {fieldErrors.services && (
              <span className="error">{fieldErrors.services}</span>
            )}
          </fieldset>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit interest"}
          </button>

          {message && <p className="message">{message}</p>}
        </form>
      </section>

      <section className="card">
        <div className="listHeader">
          <h2>Saved leads</h2>

          <label>
            Filter by service
            <select value={selectedFilter} onChange={handleFilterChange}>
              <option value="">All services</option>
              {SERVICES.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>
        </div>

        {isLoadingLeads && <p>Loading leads...</p>}
        {loadError && <p className="error">{loadError}</p>}

        {!isLoadingLeads && leads.length === 0 && (
          <p>No leads yet. Submitted leads will appear here.</p>
        )}

        <ul className="leads">
          {leads.map((lead) => (
            <li key={lead.id}>
              <strong>{lead.name}</strong>
              <span>{lead.email}</span>
              <span>{lead.mobile}</span>
              <span>{lead.postcode}</span>
              <span>{lead.services.join(", ")}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
