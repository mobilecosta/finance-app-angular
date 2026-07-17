import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useFinanceApi } from "@/hooks/useFinanceApi";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, TrendingDown, Wallet, Plus, AlertCircle } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { format, startOfMonth, endOfMonth } from "date-fns";

interface DashboardMetrics {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}

interface MonthlyData {
  month: string;
  income: number;
  expense: number;
  balance: number;
}

interface CategoryData {
  id: string;
  name: string;
  color: string;
  total: number;
  count: number;
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];

export default function Dashboard() {
  const { user } = useAuth();
  const api = useFinanceApi();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get current month date range
        const now = new Date();
        const startDate = format(startOfMonth(now), "yyyy-MM-dd");
        const endDate = format(endOfMonth(now), "yyyy-MM-dd");

        // Load metrics
        const metricsResult = await api.getDashboardMetrics(startDate, endDate);
        if (metricsResult) {
          setMetrics(metricsResult);
        } else {
          setError("Não foi possível carregar as métricas");
        }

        // Load monthly data
        const monthlyResult = await api.getMonthlyData(startDate, endDate);
        if (monthlyResult) {
          setMonthlyData(monthlyResult);
        }

        // Load category data
        const categoryResult = await api.getCategoryData(startDate, endDate);
        if (categoryResult) {
          setCategoryData(categoryResult);
        }
      } catch (err: any) {
        console.error("Failed to load dashboard data:", err);
        setError("Erro ao carregar dados do dashboard");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadDashboardData();
    }
  }, [user, api]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-slate-400">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">
            Bem-vindo, {user?.user_metadata?.full_name || user?.email}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Total Balance Card */}
          <Card className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Saldo Total</p>
                <p className="text-3xl font-bold text-white">
                  {formatCurrency(metrics?.balance || 0)}
                </p>
              </div>
              <Wallet className="w-12 h-12 text-blue-400 opacity-50" />
            </div>
          </Card>

          {/* Income Card */}
          <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Receitas</p>
                <p className="text-3xl font-bold text-green-400">
                  {formatCurrency(metrics?.totalIncome || 0)}
                </p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-400 opacity-50" />
            </div>
          </Card>

          {/* Expense Card */}
          <Card className="bg-gradient-to-br from-red-500/20 to-orange-500/20 border-red-500/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Despesas</p>
                <p className="text-3xl font-bold text-red-400">
                  {formatCurrency(metrics?.totalExpense || 0)}
                </p>
              </div>
              <TrendingDown className="w-12 h-12 text-red-400 opacity-50" />
            </div>
          </Card>

          {/* Transactions Card */}
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Transações</p>
                <p className="text-3xl font-bold text-purple-400">
                  {metrics?.transactionCount || 0}
                </p>
              </div>
              <Plus className="w-12 h-12 text-purple-400 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Monthly Cash Flow Chart */}
          <Card className="bg-slate-800/50 border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Fluxo de Caixa Mensal</h3>
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => formatCurrency(value as number)}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="income"
                    stroke="#10b981"
                    name="Receitas"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="expense"
                    stroke="#ef4444"
                    name="Despesas"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="balance"
                    stroke="#3b82f6"
                    name="Saldo"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-slate-400">
                Sem dados disponíveis
              </div>
            )}
          </Card>

          {/* Monthly Income vs Expense Chart */}
          <Card className="bg-slate-800/50 border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Receitas vs Despesas</h3>
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => formatCurrency(value as number)}
                  />
                  <Legend />
                  <Bar dataKey="income" fill="#10b981" name="Receitas" />
                  <Bar dataKey="expense" fill="#ef4444" name="Despesas" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-slate-400">
                Sem dados disponíveis
              </div>
            )}
          </Card>
        </div>

        {/* Category Distribution Chart */}
        <div className="mb-8">
          <Card className="bg-slate-800/50 border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Distribuição por Categoria</h3>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, total }) =>
                      `${name}: ${formatCurrency(total)}`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="total"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color || COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(value as number)}
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-slate-400">
                Sem dados disponíveis
              </div>
            )}
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nova Transação
          </Button>
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
            Ver Relatórios
          </Button>
        </div>
      </div>
    </div>
  );
}
