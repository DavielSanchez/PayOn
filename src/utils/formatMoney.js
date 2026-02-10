const formatMoney = (value, currency = "USD", locale = "en-US") => {
    if (typeof value !== "number") return "";

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
    }).format(value);
};

export default formatMoney;