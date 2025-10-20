import React from 'react';

// 임시로 차트 대신 플레이스홀더 컴포넌트 사용
export const MonthlyRevenueChart = () => {
  return (
    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 mb-2">월별 수익 추이</p>
        <p className="text-sm text-gray-400">차트 라이브러리 로딩 중...</p>
      </div>
    </div>
  );
};

export const CategoryExpenseChart = () => {
  return (
    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 mb-2">카테고리별 지출</p>
        <p className="text-sm text-gray-400">차트 라이브러리 로딩 중...</p>
      </div>
    </div>
  );
};

export default { MonthlyRevenueChart, CategoryExpenseChart };
