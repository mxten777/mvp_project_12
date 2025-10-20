import React, { useState, useEffect } from 'react';
import { PlusCircle, TrendingUp, FileText, Home, Settings } from 'lucide-react';
import { MonthlyRevenueChart, CategoryExpenseChart } from './components/Charts';
import { mockData, generateAIReport } from './utils/dataAnalysis';
import { addTransaction, calculateStats } from './utils/dataStore';

// 임시 컴포넌트들 (나중에 별도 파일로 분리)
const Navigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: '홈' },
    { id: 'add', icon: PlusCircle, label: '기록' },
    { id: 'stats', icon: TrendingUp, label: '통계' },
    { id: 'reports', icon: FileText, label: '보고서' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
              activeTab === id
                ? 'text-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon size={24} />
            <span className="text-xs mt-1">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const HomePage = ({ stats, onRefresh }) => {
  const today = new Date().toLocaleDateString('ko-KR');
  
  return (
    <div className="p-4 pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">AI 간편장부</h1>
        <p className="text-gray-600">{today}</p>
      </div>

      {/* 오늘의 요약 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card bg-success-50 border-success-200">
          <h3 className="text-sm text-success-700 font-medium">오늘 수입</h3>
          <p className="text-2xl font-bold text-success-600">+{stats.today.income.toLocaleString()}원</p>
        </div>
        <div className="card bg-danger-50 border-danger-200">
          <h3 className="text-sm text-danger-700 font-medium">오늘 지출</h3>
          <p className="text-2xl font-bold text-danger-600">-{stats.today.expense.toLocaleString()}원</p>
        </div>
      </div>

      {/* 이번 달 요약 */}
      <div className="card mb-6">
        <h3 className="text-lg font-semibold mb-4">이번 달 요약</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">총 수입</span>
            <span className="font-semibold text-success-600">+{stats.monthly.income.toLocaleString()}원</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">총 지출</span>
            <span className="font-semibold text-danger-600">-{stats.monthly.expense.toLocaleString()}원</span>
          </div>
          <hr />
          <div className="flex justify-between">
            <span className="font-semibold text-gray-900">순이익</span>
            <span className={`font-bold text-lg ${stats.monthly.net >= 0 ? 'text-primary-600' : 'text-danger-600'}`}>
              {stats.monthly.net >= 0 ? '+' : ''}{stats.monthly.net.toLocaleString()}원
            </span>
          </div>
        </div>
      </div>

      {/* 최근 거래 */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">최근 거래</h3>
        <div className="space-y-3">
          {stats.recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex justify-between items-center py-2">
              <div>
                <span className="font-medium text-gray-900">{transaction.category}</span>
                <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString('ko-KR')}</p>
                {transaction.memo && <p className="text-xs text-gray-400">{transaction.memo}</p>}
              </div>
              <span className={`font-semibold ${
                transaction.type === 'income' ? 'text-success-600' : 'text-danger-600'
              }`}>
                {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toLocaleString()}원
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AddTransactionPage = ({ onTransactionAdded }) => {
  const [type, setType] = useState('income');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [memo, setMemo] = useState('');

  const incomeCategories = ['매출', '이자수익', '기타수입'];
  const expenseCategories = ['재료비', '인건비', '임대료', '광고비', '통신비', '기타'];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const transaction = {
      type,
      amount: parseInt(amount),
      category,
      memo: memo.trim()
    };
    
    try {
      addTransaction(transaction);
      alert(`${type === 'income' ? '수입' : '지출'} ${parseInt(amount).toLocaleString()}원이 기록되었습니다.`);
      
      // 폼 초기화
      setAmount('');
      setCategory('');
      setMemo('');
      
      // 부모 컴포넌트에 변경 알림
      if (onTransactionAdded) {
        onTransactionAdded();
      }
    } catch (error) {
      alert('저장 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">거래 기록</h1>
      
      {/* 수입/지출 선택 */}
      <div className="flex mb-6">
        <button
          onClick={() => setType('income')}
          className={`flex-1 py-3 text-center font-medium rounded-l-lg border ${
            type === 'income'
              ? 'bg-success-600 text-white border-success-600'
              : 'bg-white text-gray-700 border-gray-300'
          }`}
        >
          수입
        </button>
        <button
          onClick={() => setType('expense')}
          className={`flex-1 py-3 text-center font-medium rounded-r-lg border ${
            type === 'expense'
              ? 'bg-danger-600 text-white border-danger-600'
              : 'bg-white text-gray-700 border-gray-300'
          }`}
        >
          지출
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 금액 입력 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            금액
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="금액을 입력하세요"
            className="input-field"
            required
          />
        </div>

        {/* 카테고리 선택 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            카테고리
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field"
            required
          >
            <option value="">카테고리를 선택하세요</option>
            {(type === 'income' ? incomeCategories : expenseCategories).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* 메모 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            메모 (선택사항)
          </label>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="메모를 입력하세요"
            className="input-field"
            rows="3"
          />
        </div>

        <button type="submit" className="w-full btn-primary">
          기록하기
        </button>
      </form>
    </div>
  );
};

const StatsPage = () => {
  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">통계</h1>
      
      <div className="card mb-6">
        <h3 className="text-lg font-semibold mb-4">월별 수익 추이</h3>
        <div className="h-64">
          <MonthlyRevenueChart />
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">카테고리별 지출</h3>
        <div className="h-64">
          <CategoryExpenseChart />
        </div>
      </div>
    </div>
  );
};

const ReportsPage = () => {
  const aiReport = generateAIReport(mockData);
  
  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">AI 보고서</h1>
      
      <div className="card mb-6">
        <h3 className="text-lg font-semibold mb-4">이번 달 재무 분석</h3>
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed">
            📈 <strong>수익성 분석:</strong> {aiReport.profitAnalysis}
          </p>
          <p className="leading-relaxed">
            💡 <strong>개선 제안:</strong> {aiReport.improvement}
          </p>
          <p className="leading-relaxed">
            🎯 <strong>다음 달 전망:</strong> {aiReport.forecast}
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">주요 지표</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-600">{aiReport.metrics.profitMargin}</p>
            <p className="text-sm text-gray-600">수익률</p>
          </div>
          <div className="text-center">
            <p className={`text-2xl font-bold ${aiReport.metrics.growth.startsWith('+') ? 'text-success-600' : 'text-danger-600'}`}>
              {aiReport.metrics.growth}
            </p>
            <p className="text-sm text-gray-600">전월 대비</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">{aiReport.metrics.expenseRatio}</p>
            <p className="text-sm text-gray-600">주요 지출 비율</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{aiReport.metrics.operatingDays}</p>
            <p className="text-sm text-gray-600">영업일</p>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [stats, setStats] = useState({
    today: { income: 0, expense: 0, net: 0 },
    monthly: { income: 0, expense: 0, net: 0 },
    categoryExpenses: {},
    recentTransactions: []
  });

  // 컴포넌트 마운트 시 데이터 로드
  useEffect(() => {
    refreshStats();
  }, []);

  const refreshStats = () => {
    const newStats = calculateStats();
    setStats(newStats);
  };

  const handleTransactionAdded = () => {
    refreshStats();
    setActiveTab('home'); // 저장 후 홈으로 이동
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage stats={stats} onRefresh={refreshStats} />;
      case 'add':
        return <AddTransactionPage onTransactionAdded={handleTransactionAdded} />;
      case 'stats':
        return <StatsPage />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <HomePage stats={stats} onRefresh={refreshStats} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
