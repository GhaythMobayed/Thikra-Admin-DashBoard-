import { Card, Row, Statistic, Typography } from "antd";

const StatisticsCard = ({ title, value, icon }) => {
  return (
    <Card>
      <Statistic
        title={<Typography.Text ellipsis>{title}</Typography.Text>}
        value={value}
        valueRender={(node) => (
          <Row justify="space-between" style={{ fontSize: "1.5rem" }}>
            <div>{node}</div>
            <div>{icon}</div>
          </Row>
        )}
      />
    </Card>
  );
};

export default StatisticsCard;
