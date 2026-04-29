import { Card, Row, Col,Space } from "antd";
import { FaUser } from "react-icons/fa";
import { useState ,useEffect } from "react";
import { MdCelebration } from "react-icons/md";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import StatisticsCard from "../../components/statisticsCard/StatisticsCard";

function UserAnalytics() {
   const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };
  
      checkMobile();
      window.addEventListener("resize", checkMobile);
  
      return () => window.removeEventListener("resize", checkMobile);
    }, []);
  const analyticsData = [
    {
      title: "Total Users",
      value: 180,
    },
    {
      title: "Average Events / User",
      value: 12,
    },
  ];

  const icons = [<FaUser />, <MdCelebration />];

  const userGrowthData = [
    { month: "Jan", users: 50 },
    { month: "Feb", users: 75 },
    { month: "Mar", users: 120 },
    { month: "Apr", users: 160 },
    { month: "May", users: 180 },
    { month: "Jun", users: 210 },
    { month: "Jul", users: 250 },
    { month: "Aug", users: 300 },
    { month: "Sep", users: 350 },
    { month: "Oct", users: 400 },
    { month: "Nov", users: 450 },
    { month: "Dec", users: 500 },
  ];

  return (
    <div  style={{display:"flex" , flexDirection:"column" , gap:"20px" }}>
      <Row gutter={[10,10]}>
        {analyticsData.map((item, index) => (
          <Col xs={24} sm={12} md={12} key={index}>
            <StatisticsCard
              title={item.title}
              value={item.value}
              icon={icons[index]}
            />
          </Col>
        ))}
      </Row>

      <Card
        title="User Growth Over Time"
      >
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={userGrowthData}>
            <CartesianGrid strokeDasharray="4 5" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="users"
              stroke="#1890ff"
              strokeWidth={1}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

export { UserAnalytics };
