import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Truck,
  Shield,
  Check,
  ChevronRight,
  Lock,
  MapPin,
  User,
  Phone,
  Mail,
  Edit2,
  AlertCircle
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { useAuth } from "../context/AuthContext";

const steps = [
  { id: 1, name: "Contact", icon: User },
  { id: 2, name: "Shipping", icon: Truck },
  { id: 3, name: "Payment", icon: CreditCard },
  { id: 4, name: "Review", icon: Check },
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user, updateAddress } = useAuth();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  const [errors, setErrors] = useState({});
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const [formData, setFormData] = useState({
    email: user?.email || "",
    fullName: user?.name || "",
    address: user?.address?.address || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zip: user?.address?.zip || "",
    country: user?.address?.country || "United States",
    phone: user?.address?.phone || "",
    shippingMethod: "standard",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardName: "",
    saveInfo: true,
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        email: user.email || prev.email,
        fullName: user.name || prev.fullName,
        address: user.address?.address || prev.address,
        city: user.address?.city || prev.city,
        state: user.address?.state || prev.state,
        zip: user.address?.zip || prev.zip,
        country: user.address?.country || prev.country,
        phone: user.address?.phone || prev.phone,
      }));
    }
  }, [user]);

  const shipping = formData.shippingMethod === "express" ? 24 : formData.shippingMethod === "standard" ? 12 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    }
    return v;
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\D/g, "");
    if (v.length >= 2) {
      return `${v.slice(0, 2)}/${v.slice(2, 4)}`;
    }
    return v;
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone || !/^[\d\s\-\+\(\)]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    const cardNum = formData.cardNumber.replace(/\s/g, "");
    if (!cardNum || cardNum.length < 13 || cardNum.length > 19) {
      newErrors.cardNumber = "Please enter a valid card number";
    }
    if (!formData.cardName || formData.cardName.length < 2) {
      newErrors.cardName = "Please enter the name on card";
    }
    const expiry = formData.cardExpiry.replace(/\D/g, "");
    if (!expiry || expiry.length !== 4) {
      newErrors.cardExpiry = "Please enter a valid expiry date (MM/YY)";
    } else {
      const month = parseInt(expiry.slice(0, 2));
      const year = parseInt(expiry.slice(2, 4));
      if (month < 1 || month > 12) {
        newErrors.cardExpiry = "Please enter a valid month (01-12)";
      }
    }
    if (!formData.cardCvc || formData.cardCvc.length < 3) {
      newErrors.cardCvc = "Please enter a valid CVC";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = formatCardNumber(value);
    } else if (name === "cardExpiry") {
      formattedValue = formatExpiry(value);
    } else if (name === "cardCvc") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : formattedValue,
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const nextStep = () => {
    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 3 && !validateStep3()) return;
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleConfirmAddress = () => {
    const addressData = {
      fullName: formData.fullName,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      country: formData.country
    };
    updateAddress(addressData);
    setAddressConfirmed(true);
  };

  const validateForm = () => {
    const addressErrors = {};
    if (!formData.fullName) addressErrors.fullName = "Full name is required";
    if (!formData.address) addressErrors.address = "Address is required";
    if (!formData.city) addressErrors.city = "City is required";
    if (!formData.zip) addressErrors.zip = "ZIP code is required";

    const cardErrors = {};
    const cardNum = formData.cardNumber.replace(/\s/g, "");
    if (!cardNum || cardNum.length < 13) cardErrors.cardNumber = "Valid card number required";
    if (!formData.cardExpiry || formData.cardExpiry.length !== 5) cardErrors.cardExpiry = "Valid expiry required";
    if (!formData.cardCvc || formData.cardCvc.length < 3) cardErrors.cardCvc = "Valid CVC required";

    const allErrors = { ...addressErrors, ...cardErrors };
    setErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!acceptedTerms) return;

    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const result = addOrder(items, total, shipping, tax, formData);
    clearCart();
    navigate("/track-order", { state: { trackingNumber: result.trackingNumber } });
  };

  if (items.length === 0) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
            <CreditCard className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Add some products before checking out.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  const StepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-center">
        {steps.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  currentStep >= step.id
                    ? "bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {currentStep > step.id ? (
                  <Check size={20} />
                ) : (
                  <step.icon size={20} />
                )}
              </div>
              <span
                className={`mt-2 text-sm font-medium ${
                  currentStep >= step.id ? "text-gray-900" : "text-gray-500"
                }`}
              >
                {step.name}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`w-12 sm:w-24 h-1 mx-2 sm:mx-4 rounded ${
                  currentStep > step.id ? "bg-primary-500" : "bg-gray-200"
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const UserDetailsCard = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <User size={20} className="text-primary-600" />
          Account Information
        </h3>
        {user && (
          <span className="text-xs bg-primary-100 text-primary-700 px-3 py-1 rounded-full font-medium">
            Logged in
          </span>
        )}
      </div>
      {user ? (
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <User size={16} className="text-gray-400" />
            <span className="text-gray-600">{user.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={16} className="text-gray-400" />
            <span className="text-gray-600">{user.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={16} className="text-gray-400" />
            <span className="text-gray-600">{formData.phone || "Not provided"}</span>
          </div>
        </div>
      ) : (
        <p className="text-gray-600 text-sm">
          Continue as guest or <Link to="/login" className="text-primary-600 font-medium hover:underline">sign in</Link> to save your details.
        </p>
      )}
    </div>
  );

  const SavedAddressCard = () => (
    user?.address?.address && (
      <div className="bg-primary-50 rounded-2xl border border-primary-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <MapPin size={20} className="text-primary-600" />
            Saved Address
          </h3>
          {addressConfirmed && (
            <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
              Confirmed
            </span>
          )}
        </div>
        <div className="space-y-2 text-sm text-gray-700">
          <p className="font-semibold text-gray-900">{user.address.fullName}</p>
          <p>{user.address.address}</p>
          <p>{user.address.city}, {user.address.state} {user.address.zip}</p>
          <p>{user.address.country}</p>
          <p className="text-gray-500">{user.address.phone}</p>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={() => {
              setAddressConfirmed(true);
              setCurrentStep(2);
            }}
            disabled={addressConfirmed}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              addressConfirmed
                ? "bg-green-100 text-green-700 cursor-default"
                : "bg-primary-600 text-white hover:bg-primary-700"
            }`}
          >
            {addressConfirmed ? "Address Confirmed" : "Confirm Address"}
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Edit2 size={16} />
          </button>
        </div>
      </div>
    )
  );

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-6 sm:py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your purchase in just a few steps</p>
        </div>

        <StepIndicator />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-fadeIn">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>

                  <UserDetailsCard />

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="email" className="label">Email address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="input"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="label">Phone number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="mt-8 w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Continue to Shipping
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-fadeIn">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Address</h2>

                  <SavedAddressCard />

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="fullName" className="label">Full name</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        className="input"
                      />
                    </div>

                    <div>
                      <label htmlFor="address" className="label">Street address</label>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        autoComplete="street-address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="input"
                        placeholder="123 Market Street"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="label">City</label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="input"
                        />
                      </div>
                      <div>
                        <label htmlFor="state" className="label">State</label>
                        <input
                          id="state"
                          name="state"
                          type="text"
                          autoComplete="address-level1"
                          value={formData.state}
                          onChange={handleChange}
                          className="input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="zip" className="label">ZIP code</label>
                        <input
                          id="zip"
                          name="zip"
                          type="text"
                          autoComplete="postal-code"
                          required
                          value={formData.zip}
                          onChange={handleChange}
                          className="input"
                        />
                      </div>
                      <div>
                        <label htmlFor="country" className="label">Country</label>
                        <select
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          className="input"
                        >
                          <option>United States</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Method</h3>
                    <div className="space-y-3">
                      {[
                        { id: "express", name: "Express", price: 24, time: "1-2 business days" },
                        { id: "standard", name: "Standard", price: 12, time: "3-5 business days" },
                        { id: "pickup", name: "Store Pickup", price: 0, time: "Ready in 2 hours" },
                      ].map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.shippingMethod === method.id
                              ? "border-primary-500 bg-primary-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shippingMethod"
                              value={method.id}
                              checked={formData.shippingMethod === method.id}
                              onChange={handleChange}
                              className="w-4 h-4 text-primary-600"
                            />
                            <div>
                              <div className="font-semibold text-gray-900">{method.name}</div>
                              <div className="text-sm text-gray-500">{method.time}</div>
                            </div>
                          </div>
                          <span className="font-bold text-gray-900">
                            {method.price === 0 ? "FREE" : `$${method.price}`}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      Continue to Payment
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-fadeIn">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Payment Details</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Lock size={16} className="text-green-600" />
                      Secure checkout
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="label">Card number</label>
                      <div className="relative">
                        <input
                          id="cardNumber"
                          name="cardNumber"
                          type="text"
                          required
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          className={`input pl-12 ${errors.cardNumber ? "border-red-500 focus:ring-red-500" : ""}`}
                          maxLength="19"
                        />
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      </div>
                      {errors.cardNumber && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={14} /> {errors.cardNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cardName" className="label">Name on card</label>
                      <input
                        id="cardName"
                        name="cardName"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        value={formData.cardName}
                        onChange={handleChange}
                        className={`input ${errors.cardName ? "border-red-500 focus:ring-red-500" : ""}`}
                      />
                      {errors.cardName && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle size={14} /> {errors.cardName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cardExpiry" className="label">Expiry date</label>
                        <input
                          id="cardExpiry"
                          name="cardExpiry"
                          type="text"
                          required
                          placeholder="MM/YY"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          className={`input ${errors.cardExpiry ? "border-red-500 focus:ring-red-500" : ""}`}
                          maxLength="5"
                        />
                        {errors.cardExpiry && (
                          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle size={14} /> {errors.cardExpiry}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="cardCvc" className="label">CVC</label>
                        <input
                          id="cardCvc"
                          name="cardCvc"
                          type="text"
                          required
                          placeholder="123"
                          value={formData.cardCvc}
                          onChange={handleChange}
                          className={`input ${errors.cardCvc ? "border-red-500 focus:ring-red-500" : ""}`}
                          maxLength="4"
                        />
                        {errors.cardCvc && (
                          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle size={14} /> {errors.cardCvc}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-bold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      Review Order
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-fadeIn">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Review Your Order</h2>

                  <div className="space-y-4 mb-8">
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">Shipping to</h3>
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                        >
                          <Edit2 size={16} />
                        </button>
                      </div>
                      <p className="text-gray-600">
                        {formData.fullName}<br />
                        {formData.address}<br />
                        {formData.city}, {formData.state} {formData.zip}<br />
                        {formData.country}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">Payment method</h3>
                        <button
                          type="button"
                          onClick={() => setCurrentStep(3)}
                          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                        >
                          <Edit2 size={16} />
                        </button>
                      </div>
                      <p className="text-gray-600">
                        Card ending in {formData.cardNumber.replace(/\s/g, "").slice(-4)}<br />
                        {formData.cardName}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">Shipping method</h3>
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                        >
                          <Edit2 size={16} />
                        </button>
                      </div>
                      <p className="text-gray-600">
                        {formData.shippingMethod === "express" && "Express delivery (1-2 days) - $24"}
                        {formData.shippingMethod === "standard" && "Standard delivery (3-5 days) - $12"}
                        {formData.shippingMethod === "pickup" && "Store pickup - FREE"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isProcessing || !acceptedTerms}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock size={20} />
                          Place Order - ${total.toFixed(2)}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                <h3 className="font-bold text-gray-900 mb-4">Order Summary ({items.length} items)</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.cartKey} className="flex gap-3 pb-3 border-b border-gray-100 last:border-0">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">
                          {item.selectedColor} / {item.selectedSize}
                        </p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <div className="text-sm text-gray-500">x{item.quantity}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <dl className="space-y-3">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Subtotal</dt>
                    <dd className="font-semibold">${subtotal.toFixed(2)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Shipping</dt>
                    <dd className="font-semibold">
                      {shipping === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Tax</dt>
                    <dd className="font-semibold">${tax.toFixed(2)}</dd>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <dt className="text-lg font-bold text-gray-900">Total</dt>
                      <dd className="text-2xl font-bold text-primary-600">${total.toFixed(2)}</dd>
                    </div>
                  </div>
                </dl>

<div className="mt-6 pt-6 border-t border-gray-200">
                   <label className="flex items-start gap-3 cursor-pointer">
                     <input
                       type="checkbox"
                       checked={acceptedTerms}
                       onChange={(e) => setAcceptedTerms(e.target.checked)}
                       className="mt-1 w-4 h-4 text-primary-600 rounded"
                     />
                     <span className="text-sm text-gray-600">
                       I agree to the{" "}
                       <Link to="/terms" className="text-primary-600 hover:underline">
                         Terms of Service
                       </Link>{" "}
                       and{" "}
                       <Link to="/privacy" className="text-primary-600 hover:underline">
                         Privacy Policy
                       </Link>
                     </span>
                   </label>
                 </div>

                <div className="mt-6 flex items-center justify-center gap-4 text-gray-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>SSL Encrypted</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Lock className="w-4 h-4 text-green-600" />
                    <span>Secure</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}