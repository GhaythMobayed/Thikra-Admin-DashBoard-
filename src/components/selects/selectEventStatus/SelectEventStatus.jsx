import React from "react";
import InputSelect from "../../inputSelect/InputSelect";
import EventStatisticsActions from "../../../actions/EventsActions";

const SelectEventStatus = (props) => {
  const options = [
    { value: EventStatisticsActions.eventStatus.DRAFT, label: "Draft" },
    { value: EventStatisticsActions.eventStatus.ACTIVE, label: "Active" },
    { value: EventStatisticsActions.eventStatus.COMPLETED, label: "Completed" },
    { value: EventStatisticsActions.eventStatus.CANCELLED, label: "Cancelled" },
  ];

  return <InputSelect options={options} {...props} />;
};

export default SelectEventStatus;
