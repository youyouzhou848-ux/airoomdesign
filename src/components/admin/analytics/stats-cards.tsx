import { StatCard } from "./stat-card";
import {
  Users as UsersIcon,
  Rocket,
  Video,
  TrendingUp,
  Billing,
  BarChart3,
  CheckCircle,
  User,
} from "@/components/ui/icons";

interface Stats {
  totalUsers: number;
  totalOrders: number;
  paidOrders: number;
  totalVideos: number;
  firstVideoConversionRate: number;
  paymentConversionRate: number;
  videoSuccessRate: number;
  usersWithoutVideos: number;
}

interface StatsCardsProps {
  stats: Stats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="用户总数"
        value={stats.totalUsers.toLocaleString()}
        description="注册用户"
        icon={UsersIcon}
      />

      <StatCard
        title="购入积分流水"
        value={stats.totalOrders.toLocaleString()}
        description="Waffo 发放记录，未扣退款"
        icon={Rocket}
      />

      <StatCard
        title="发放订单"
        value={stats.paidOrders.toLocaleString()}
        description="去重后的发放订单"
        icon={Billing}
      />

      <StatCard
        title="出图任务数"
        value={stats.totalVideos.toLocaleString()}
        description="含结算、释放和冻结"
        icon={Video}
      />

      <StatCard
        title="发起任务转化率"
        value={`${stats.firstVideoConversionRate}%`}
        description="发起任务的用户占比"
        icon={TrendingUp}
        valueClassName="text-purple-600"
      />

      <StatCard
        title="购入积分用户占比"
        value={`${stats.paymentConversionRate}%`}
        description="未核销退款或其他测试账号"
        icon={Billing}
        valueClassName="text-green-600"
      />

      <StatCard
        title="任务结算率"
        value={`${stats.videoSuccessRate}%`}
        description="结算 ÷（结算＋释放）"
        icon={CheckCircle}
        iconClassName="text-green-600"
        valueClassName="text-green-600"
      />

      <StatCard
        title="未发起任务用户"
        value={stats.usersWithoutVideos.toLocaleString()}
        description="从未冻结任务积分"
        icon={User}
      />
    </div>
  );
}
