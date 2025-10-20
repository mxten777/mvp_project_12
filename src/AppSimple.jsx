import React, { useState } from 'react';
import { PlusCircle, TrendingUp, FileText, Home } from 'lucide-react';

const HomePage = () => {
  const today = new Date().toLocaleDateString('ko-KR');
  
  return (
    <div className="p-4 pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">AI 간편장부</h1>
        <p className="text-gray-600">{today}</p>
      </div>

      {/* 오늘의 요약 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-lg shadow-sm border p-6 bg-green-50 border-green-200">
          <h3 className="text-sm text-green-700 font-medium">오늘 수입</h3>
          <p className="text-2xl font-bold text-green-600">+150,000원</p>
        </div>
        <div className="rounded-lg shadow-sm border p-6 bg-red-50 border-red-200">
          <h3 className="text-sm text-red-700 font-medium">오늘 지출</h3>
          <p className="text-2xl font-bold text-red-600">-45,000원</p>
        </div>
      </div>

      {/* 이번 달 요약 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">이번 달 요약</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">총 수입</span>
            <span className="font-semibold text-green-600">+2,500,000원</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">총 지출</span>
            <span className="font-semibold text-red-600">-1,200,000원</span>
          </div>
          <hr />
          <div className="flex justify-between">
            <span className="font-semibold text-gray-900">순이익</span>
            <span className="font-bold text-lg text-blue-600">+1,300,000원</span>
          </div>
        </div>
      </div>

      {/* 최근 거래 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">최근 거래</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2">
            <div>
              <span className="font-medium text-gray-900">매출</span>
              <p className="text-sm text-gray-500">오늘</p>
            </div>
            <span className="font-semibold text-green-600">+150,000원</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <div>
              <span className="font-medium text-gray-900">재료비</span>
              <p className="text-sm text-gray-500">오늘</p>
            </div>
            <span className="font-semibold text-red-600">-45,000원</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddTransactionPage = () => {
  const [type, setType] = useState('income');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${type === 'income' ? '수입' : '지출'} ${amount}원이 기록되었습니다.`);
    setAmount('');
    setCategory('');
  };

  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">거래 기록</h1>
      
      <div className="flex mb-6">
        <button
          onClick={() => setType('income')}
          className={`flex-1 py-3 text-center font-medium rounded-l-lg border ${
            type === 'income'
              ? 'bg-green-600 text-white border-green-600'
              : 'bg-white text-gray-700 border-gray-300'
          }`}
        >
          수입
        </button>
        <button
          onClick={() => setType('expense')}
          className={`flex-1 py-3 text-center font-medium rounded-r-lg border ${
            type === 'expense'
              ? 'bg-red-600 text-white border-red-600'
              : 'bg-white text-gray-700 border-gray-300'
          }`}
        >
          지출
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">금액</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="금액을 입력하세요"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">카테고리</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="">카테고리를 선택하세요</option>
            {type === 'income' ? (
              <>
                <option value="매출">매출</option>
                <option value="이자수익">이자수익</option>
                <option value="기타수입">기타수입</option>
              </>
            ) : (
              <>
                <option value="재료비">재료비</option>
                <option value="인건비">인건비</option>
                <option value="임대료">임대료</option>
                <option value="기타">기타</option>
              </>
            )}
          </select>
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg"
        >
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
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">월별 수익 추이</h3>
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">차트가 여기에 표시됩니다</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">카테고리별 지출</h3>
        <div className="space-y-3">
          {[
            { category: '재료비', amount: 450000, percentage: 45 },
            { category: '인건비', amount: 300000, percentage: 30 },
            { category: '임대료', amount: 150000, percentage: 15 },
            { category: '기타', amount: 100000, percentage: 10 },
          ].map((item) => (
            <div key={item.category} className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">{item.category}</span>
                <span className="font-semibold">{item.amount.toLocaleString()}원</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ReportsPage = () => {
  return (
    <div className="p-4 pb-20">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">AI 보고서</h1>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">이번 달 재무 분석</h3>
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed">
            📈 <strong>수익성 분석:</strong> 이번 달 순이익은 전월 대비 15% 증가했습니다.
          </p>
          <p className="leading-relaxed">
            💡 <strong>개선 제안:</strong> 재료비 비중이 45%로 높습니다. 공급업체 다변화를 검토해보세요.
          </p>
          <p className="leading-relaxed">
            🎯 <strong>다음 달 전망:</strong> 현재 추세를 유지하면 순이익 140만원 달성 가능합니다.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-4">주요 지표</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">52%</p>
            <p className="text-sm text-gray-600">수익률</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">+15%</p>
            <p className="text-sm text-gray-600">전월 대비</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">45%</p>
            <p className="text-sm text-gray-600">재료비 비율</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">26일</p>
            <p className="text-sm text-gray-600">영업일</p>
          </div>
        </div>
      </div>
    </div>
  );
};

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
                ? 'text-blue-600 bg-blue-50'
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

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'add':
        return <AddTransactionPage />;
      case 'stats':
        return <StatsPage />;
      case 'reports':
        return <ReportsPage />;
      default:
        return <HomePage />;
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
