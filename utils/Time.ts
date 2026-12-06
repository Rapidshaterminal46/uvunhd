// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const seconds = (val: number) => val;
const minutes = (val: number) => val * seconds(60);
const hours = (val: number) => val * minutes(60);
const days = (val: number) => val * hours(24);
const weeks = (val: number) => val * days(7);
const years = (val: number) => val * days(365);

export const duration = { seconds, minutes, hours, days, weeks, years };
