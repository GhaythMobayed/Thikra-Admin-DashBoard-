import dayjs from "dayjs";
import React from "react";

export const myMoment = (date) => {
  let mm;
  if (date) {
    mm = dayjs.parseZone(date);
  } else {
    mm = dayjs();
  }
  return mm;
};

const UtilDate = {
  formatDateTime: (dat) => {
    if (dat) {
      try {
        return dayjs(dat).format("DD/MM/YYYY HH:mm");
      } catch (error) {
        return "---";
      }
    }
    return "---";
  },
  formatDateTimeFroBackEnd: (dat) => {
    if (dat) {
      try {
        return dayjs(dat).format("YYYY-MM-DD HH:mm:ss");
      } catch (error) {
        return undefined;
      }
    }
    return undefined;
  },
  formatDate: (dat) => {
    if (dat) {
      try {
        return dayjs(dat).format("DD/MM/YYYY");
      } catch (error) {
        return "---";
      }
    }
    return "---";
  },
  getDateToday: () => {
    return myMoment();
  },
  getDate: (dat) => {
    return myMoment(dat);
  },
  getDateYesterday: (today) => {
    return myMoment(today).subtract(1, "days");
  },
  getDateTomorrow: (today) => {
    return myMoment(today).add(1, "days");
  },
  getDateDayCount: (dayCount = 1) => {
    return myMoment().add(dayCount, "days");
  },
  getDateDayCountFromDate: (today, dayCount = 1) => {
    return myMoment(today).add(dayCount, "days");
  },
  getLastWeekStart: (today) => {
    return myMoment(today).subtract(1, "weeks").startOf("week");
  },
  getLastWeekEnd: (today) => {
    return myMoment(today).subtract(1, "weeks").endOf("week");
  },
  getThisWeekStart: (today) => {
    return myMoment(today).startOf("week");
  },
  getThisWeekEnd: (today) => {
    return myMoment(today).endOf("week");
  },
  getThisMonthStart: (today) => {
    return myMoment(today).startOf("month");
  },
  getThisMonthEnd: (today) => {
    return myMoment(today).endOf("month");
  },
  getLastMonthStart: (today) => {
    return myMoment(today).subtract(1, "months").startOf("month");
  },
  getLastMonthEnd: (today) => {
    return myMoment(today).subtract(1, "months").endOf("month");
  },
  getThisYearStart: (today) => {
    return myMoment(today).startOf("year");
  },
  getThisYearEnd: (today) => {
    return myMoment(today).endOf("year");
  },
  getThisYearStart2021: () => {
    return myMoment(dayjs("20.07.2021", "DD.MM.YYYY").toDate()).startOf("year");
  },
  getThisYearRange: () => {
    return [
      UtilDate.getThisYearStart2021(),
      UtilDate.getThisYearEnd(UtilDate.getDateDayCount(15)),
    ];
  },
  convertToUTCTime: (date) => {
    return date + ".000000Z";
  },
  isTimeBetween: (serverTime, startTime, endTime) => {
    let start = dayjs(startTime, "H:mm");
    let end = dayjs(endTime, "H:mm");
    let server = dayjs(serverTime, "H:mm");
    if (end < start) {
      return (
        server >= (start && server <= dayjs("23:59:59", "h:mm:ss")) ||
        (server >= dayjs("0:00:00", "h:mm:ss") && server < end)
      );
    }
    return server >= start && server < end;
  },
  isBefore3AM: () => {
    return UtilDate.isTimeBetween(UtilDate.getDateToday(), "00:00:01", "03:00");
  },
};

export default UtilDate;
