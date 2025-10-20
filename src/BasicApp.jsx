import React, { useState } from 'react';
import {
  Home,
  PlusCircle,
  BarChart2,
  FileText,
  Moon,
  Sun,
  Lightbulb,
  TrendingUp,
  BarChartHorizontal,
  CalendarDays,
  PieChart,
  PencilLine,
  CheckCircle2,
  ArrowDownCircle,
  ArrowUpCircle,
  ListChecks
} from 'lucide-react';

function BasicApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [type, setType] = useState('income');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [isDark, setIsDark] = useState(false);

  const handleToggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount && category) {
      alert(`${type === 'income' ? '수입' : '지출'} ${parseInt(amount).toLocaleString()}원 (${category})이 기록되었습니다.`);
      setAmount('');
      setCategory('');
      setActiveTab('home'); // 기록 후 홈으로 이동
    }
  };

  return (
  <div className={"min-h-screen pb-20 " + (isDark ? "bg-gray-900" : "bg-gray-50") + " transition-colors duration-300"}>
  <div className={(isDark ? "text-gray-100" : "text-gray-900") + " p-4 max-w-lg mx-auto transition-colors duration-300"}>
          <h1 className="font-headline text-3xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-primary-600 animate-bounce" aria-hidden="true" />
            AI 간편장부
          </h1>

          {activeTab === 'home' && (
            <div>
              {/* 오늘 수입/지출 카드 */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="card flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-md transition-transform hover:scale-105">
                  <ArrowUpCircle className="w-7 h-7 text-green-600 mb-2" aria-label="오늘 수입" />
                  <h3 className="text-sm text-green-700 font-medium">오늘 수입</h3>
                  <p className="text-xl font-bold text-green-600 mt-1">+150,000원</p>
                </div>
                <div className="card flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-red-100 border-red-200 shadow-md transition-transform hover:scale-105">
                  <ArrowDownCircle className="w-7 h-7 text-red-600 mb-2" aria-label="오늘 지출" />
                  <h3 className="text-sm text-red-700 font-medium">오늘 지출</h3>
                  <p className="text-xl font-bold text-red-600 mt-1">-45,000원</p>
                </div>
              </div>

              {/* 이번 달 요약 카드 */}
              <div className="card mb-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  이번 달 요약
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>총 수입</span>
                    <span className="text-green-600 font-semibold">+2,500,000원</span>
                  </div>
                  <div className="flex justify-between">
                    <span>총 지출</span>
                    <span className="text-red-600 font-semibold">-1,200,000원</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between">
                    <span className="font-semibold">순이익</span>
                    <span className="text-blue-600 font-bold text-lg">+1,300,000원</span>
                  </div>
                </div>
              </div>

              {/* 최근 거래 카드 */}
              <div className="card bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <ArrowUpCircle className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  최근 거래
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div>
                      <span className="font-medium text-gray-900">매출</span>
                      <p className="text-sm text-gray-500">2025. 8. 2.</p>
                    </div>
                    <span className="font-semibold text-green-600">+150,000원</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div>
                      <span className="font-medium text-gray-900">재료비</span>
                      <p className="text-sm text-gray-500">2025. 8. 2.</p>
                    </div>
                    <span className="font-semibold text-red-600">-45,000원</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <div>
                      <span className="font-medium text-gray-900">매출</span>
                      <p className="text-sm text-gray-500">2025. 8. 1.</p>
                    </div>
                    <span className="font-semibold text-green-600">+200,000원</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        
        {activeTab === 'add' && (
            <div className="max-w-md mx-auto">
              <div className="card mb-6 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 shadow-md animate-fade-in">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <PencilLine className="w-6 h-6 text-primary-600" aria-hidden="true" />
                  거래 기록
                </h2>

                {/* 수입/지출 선택 */}
                <div className="flex mb-6" role="group" aria-label="수입/지출 선택">
                  <button
                    onClick={() => setType('income')}
                    className={`flex-1 py-3 text-center font-bold rounded-l-lg border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      type === 'income'
                        ? 'bg-green-600 text-white border-green-600 scale-105 shadow-lg'
                        : 'bg-white text-gray-700 border-gray-300'
                    }`}
                    aria-pressed={type === 'income'}
                  >
                    <ArrowUpCircle className="inline-block w-5 h-5 mr-1 align-middle" /> 수입
                  </button>
                  <button
                    onClick={() => setType('expense')}
                    className={`flex-1 py-3 text-center font-bold rounded-r-lg border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      type === 'expense'
                        ? 'bg-red-600 text-white border-red-600 scale-105 shadow-lg'
                        : 'bg-white text-gray-700 border-gray-300'
                    }`}
                    aria-pressed={type === 'expense'}
                  >
                    <ArrowDownCircle className="inline-block w-5 h-5 mr-1 align-middle" /> 지출
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="amount">
                      금액
                    </label>
                    <input
                      id="amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="금액을 입력하세요"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="category">
                      카테고리
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="input-field"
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
                          <option value="광고비">광고비</option>
                          <option value="통신비">통신비</option>
                          <option value="기타">기타</option>
                        </>
                      )}
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-primary w-full flex items-center justify-center gap-2 text-lg font-bold"
                  >
                    <CheckCircle2 className="w-5 h-5" /> 기록하기
                  </button>
                </form>
              </div>
            </div>
        )}

        {activeTab === 'stats' && (
            <div className="max-w-md mx-auto">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <BarChart2 className="w-6 h-6 text-primary-600" aria-hidden="true" />
                통계
              </h2>

              {/* 월별 수익 추이 카드 */}
              <div className="card mb-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  월별 수익 추이
                </h3>
                <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center animate-pulse">
                  <p className="text-gray-500">차트 영역 (예시)</p>
                </div>
              </div>

              {/* 카테고리별 지출 카드 */}
              <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  카테고리별 지출
                </h3>
                <div className="space-y-3">
                  {[
                    { category: '재료비', amount: 450000, percentage: 45 },
                    { category: '인건비', amount: 300000, percentage: 30 },
                    { category: '임대료', amount: 150000, percentage: 15 },
                    { category: '기타', amount: 100000, percentage: 10 },
                  ].map((item) => (
                    <div key={item.category} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700 font-medium">{item.category}</span>
                        <span className="font-semibold">{item.amount.toLocaleString()}원</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-purple-400 h-3 rounded-full transition-all duration-700"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
        )}

        {activeTab === 'reports' && (
            <div className="max-w-md mx-auto">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <FileText className="w-6 h-6 text-primary-600" aria-hidden="true" />
                AI 보고서
              </h2>

              {/* 이번 달 재무 분석 카드 */}
              <div className="card mb-6 bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200 shadow-md animate-fade-in">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChartHorizontal className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  이번 달 재무 분석
                </h3>
                <div className="space-y-4 text-gray-700">
                  <p className="leading-relaxed flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" aria-hidden="true" />
                    <strong>수익성 분석:</strong> 이번 달 순이익은 전월 대비 <span className="text-blue-600 font-bold">18.2%</span> 증가했습니다. 수익률 <span className="text-blue-600 font-bold">52%</span>로 양호한 수준입니다.
                  </p>
                  <p className="leading-relaxed flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" aria-hidden="true" />
                    <strong>개선 제안:</strong> 재료비 비중이 <span className="text-orange-600 font-bold">37.5%</span>로 높습니다. 공급업체 다변화를 통한 원가 절감을 검토해보세요.
                  </p>
                  <p className="leading-relaxed flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-purple-500" aria-hidden="true" />
                    <strong>다음 달 전망:</strong> 현재 추세를 유지하면 다음 달 순이익 <span className="text-green-600 font-bold">137만원</span> 달성이 가능할 것으로 예상됩니다.
                  </p>
                </div>
              </div>

              {/* 주요 지표 카드 */}
              <div className="card bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  주요 지표
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg shadow">
                    <p className="text-2xl font-bold text-blue-600">52%</p>
                    <p className="text-sm text-gray-600">수익률</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg shadow">
                    <p className="text-2xl font-bold text-green-600">+18.2%</p>
                    <p className="text-sm text-gray-600">전월 대비</p>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg shadow">
                    <p className="text-2xl font-bold text-orange-600">37.5%</p>
                    <p className="text-sm text-gray-600">재료비 비율</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg shadow">
                    <p className="text-2xl font-bold text-purple-600">26일</p>
                    <p className="text-sm text-gray-600">영업일</p>
                  </div>
                </div>
              </div>
            </div>
        )}
      </div>
      
      {/* 하단 네비게이션 */}
  <nav className={"fixed bottom-0 left-0 right-0 p-2 z-10 border-t " + (isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200") + " transition-colors duration-300"}>
          <div className="flex justify-around items-center">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                activeTab === 'home' ? 'bg-blue-100 text-blue-600 shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-label="홈"
            >
              <Home className="w-6 h-6 mb-1" aria-hidden="true" />
              <span className="text-xs">홈</span>
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`flex flex-col items-center px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                activeTab === 'add' ? 'bg-green-100 text-green-600 shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-label="기록"
            >
              <PlusCircle className="w-6 h-6 mb-1" aria-hidden="true" />
              <span className="text-xs">기록</span>
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex flex-col items-center px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                activeTab === 'stats' ? 'bg-purple-100 text-purple-600 shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-label="통계"
            >
              <BarChart2 className="w-6 h-6 mb-1" aria-hidden="true" />
              <span className="text-xs">통계</span>
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex flex-col items-center px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                activeTab === 'reports' ? 'bg-teal-100 text-teal-600 shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
              aria-label="보고서"
            >
              <FileText className="w-6 h-6 mb-1" aria-hidden="true" />
              <span className="text-xs">보고서</span>
            </button>
            {/* 다크모드 토글 */}
            <button
              className={
                "ml-2 p-2 rounded-full transition-colors " +
                (isDark ? "bg-gray-800 text-yellow-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200")
              }
              aria-label="다크모드 토글"
              onClick={handleToggleDark}
            >
              {isDark ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
    </div>
  );
}

export default BasicApp;
