export const formatePrice = (price) => {
    return `₹${price.toLocaleString('en-In')}`;
}

export const getDiscontPercent = (original, current) => {
    return Math.round(((original-current)/original) * 100)
}

