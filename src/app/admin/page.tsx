'use client';

/**
 * Admin Dashboard
 * 관리자 메인 대시보드 - 제품 현황 요약
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getUnifiedProducts } from '@/services/unifiedProductService';

interface DashboardStats {
  totalProducts: number;
  withPrice: number;
  withIngredients: number;
  withImages: number;
  displayed: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const products = await getUnifiedProducts();

      setStats({
        totalProducts: products.length,
        withPrice: products.filter(p => p.price > 0).length,
        withIngredients: products.filter(p => p.ingredients && p.ingredients.length > 0).length,
        withImages: products.filter(p => p.imageUrl && !p.imageUrl.includes('placeholder')).length,
        displayed: products.filter(p => p.isDisplayed).length,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to Beautiel Admin Panel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Products</p>
              <p className="text-3xl font-bold text-gray-900">{stats?.totalProducts || 0}</p>
            </div>
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🛍️</span>
            </div>
          </div>
          <Link href="/admin/products" className="text-sm text-pink-600 hover:underline mt-2 inline-block">
            View all →
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Displayed</p>
              <p className="text-3xl font-bold text-gray-900">{stats?.displayed || 0}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">✅</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Visible to customers</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">With Ingredients</p>
              <p className="text-3xl font-bold text-gray-900">{stats?.withIngredients || 0}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🧪</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Have ingredient data</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">With Images</p>
              <p className="text-3xl font-bold text-gray-900">{stats?.withImages || 0}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🖼️</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Have product images</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Link
            href="/admin/products"
            className="flex items-center gap-3 p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition"
          >
            <span className="text-2xl">🛍️</span>
            <div>
              <p className="font-medium text-gray-900">Products</p>
              <p className="text-sm text-gray-600">Manage catalog</p>
            </div>
          </Link>

          <Link
            href="/admin/baumann-setup"
            className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
          >
            <span className="text-2xl">🧬</span>
            <div>
              <p className="font-medium text-gray-900">Baumann Setup</p>
              <p className="text-sm text-gray-600">Generate recommendations</p>
            </div>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
          >
            <span className="text-2xl">🏠</span>
            <div>
              <p className="font-medium text-gray-900">View Store</p>
              <p className="text-sm text-gray-600">See customer view</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
