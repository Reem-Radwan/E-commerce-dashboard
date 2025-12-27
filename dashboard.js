// Dashboard Data and State
let dashboardData = null;
let charts = {};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', async () => {
    await loadData();
    initializeFilters();
    initializeCharts();
    initializeTables();
    setupEventListeners();
    animateElements();
});

// Load JSON Data
async function loadData() {
    try {
        const response = await fetch('data.json');
        dashboardData = await response.json();
    } catch (error) {
        console.error('Error loading data:', error);
        dashboardData = getEmbeddedData();
    }
}

// Embedded Data Fallback
function getEmbeddedData() {
    return {
        filters: {
            categories: ["Electronics", "Clothing", "Home & Garden", "Sports", "Beauty", "Books"],
            regions: ["North America", "Europe", "Asia Pacific", "Middle East", "Latin America"],
            status: ["Delivered", "Processing", "Shipped", "Pending", "Cancelled"]
        },
        overview: {
            totalRevenue: { value: 12847563, change: 23.5 },
            totalOrders: { value: 45892, change: 18.2 },
            totalCustomers: { value: 28456, change: 12.8 },
            avgOrderValue: { value: 280.05, change: 4.5 }
        },
        revenueByCategory: [
            { category: "Electronics", revenue: 4250000, color: "#6366F1" },
            { category: "Clothing", revenue: 3180000, color: "#EC4899" },
            { category: "Home & Garden", revenue: 2450000, color: "#10B981" },
            { category: "Sports", revenue: 1560000, color: "#F59E0B" },
            { category: "Beauty", revenue: 980000, color: "#8B5CF6" },
            { category: "Books", revenue: 427563, color: "#06B6D4" }
        ],
        topProducts: [
            { product: "iPhone 15 Pro", sales: 2450, revenue: 2817500, color: "#6366F1" },
            { product: "MacBook Air M3", sales: 890, revenue: 1068000, color: "#EC4899" },
            { product: "Nike Air Max", sales: 3200, revenue: 512000, color: "#10B981" },
            { product: "Samsung TV 65\"", sales: 456, revenue: 547200, color: "#F59E0B" },
            { product: "Dyson V15", sales: 678, revenue: 474600, color: "#8B5CF6" },
            { product: "PlayStation 5", sales: 1200, revenue: 599880, color: "#06B6D4" }
        ],
        ordersByStatus: [
            { status: "Delivered", count: 32450, color: "#10B981" },
            { status: "Processing", count: 5620, color: "#6366F1" },
            { status: "Shipped", count: 4890, color: "#F59E0B" },
            { status: "Pending", count: 2150, color: "#8B5CF6" },
            { status: "Cancelled", count: 782, color: "#EF4444" }
        ],
        monthlyRevenue: [
            { month: "Jan", revenue: 890000, orders: 3200 },
            { month: "Feb", revenue: 1050000, orders: 3800 },
            { month: "Mar", revenue: 1280000, orders: 4500 },
            { month: "Apr", revenue: 1150000, orders: 4100 },
            { month: "May", revenue: 1420000, orders: 5200 },
            { month: "Jun", revenue: 1680000, orders: 6100 },
            { month: "Jul", revenue: 1520000, orders: 5500 },
            { month: "Aug", revenue: 1890000, orders: 6800 },
            { month: "Sep", revenue: 2100000, orders: 7500 },
            { month: "Oct", revenue: 2350000, orders: 8400 },
            { month: "Nov", revenue: 3200000, orders: 11500 },
            { month: "Dec", revenue: 4250000, orders: 15200 }
        ],
        customerAcquisition: [
            { month: "Jan", newCustomers: 1250, returningCustomers: 2100 },
            { month: "Feb", newCustomers: 1480, returningCustomers: 2350 },
            { month: "Mar", newCustomers: 1720, returningCustomers: 2680 },
            { month: "Apr", newCustomers: 1560, returningCustomers: 2450 },
            { month: "May", newCustomers: 1890, returningCustomers: 2890 },
            { month: "Jun", newCustomers: 2150, returningCustomers: 3200 },
            { month: "Jul", newCustomers: 1980, returningCustomers: 3050 },
            { month: "Aug", newCustomers: 2340, returningCustomers: 3450 },
            { month: "Sep", newCustomers: 2580, returningCustomers: 3780 },
            { month: "Oct", newCustomers: 2890, returningCustomers: 4120 },
            { month: "Nov", newCustomers: 3560, returningCustomers: 5200 },
            { month: "Dec", newCustomers: 4250, returningCustomers: 6800 }
        ],
        paymentMethods: [
            { method: "Credit Card", transactions: 25600, amount: 7250000, color: "#6366F1" },
            { method: "PayPal", transactions: 12400, amount: 3480000, color: "#F59E0B" },
            { method: "Bank Transfer", transactions: 5200, amount: 1560000, color: "#10B981" },
            { method: "Cash on Delivery", transactions: 2692, amount: 557563, color: "#EC4899" }
        ],
        revenueByRegion: [
            { region: "North America", revenue: 5120000, orders: 18500 },
            { region: "Europe", revenue: 3850000, orders: 13800 },
            { region: "Asia Pacific", revenue: 2480000, orders: 8900 },
            { region: "Middle East", revenue: 890000, orders: 3200 },
            { region: "Latin America", revenue: 507563, orders: 1492 }
        ],
        productMetrics: {
            priceRange: [
                { category: "Electronics", min: 29, avg: 450, max: 2499 },
                { category: "Clothing", min: 15, avg: 85, max: 450 },
                { category: "Home & Garden", min: 25, avg: 180, max: 1200 },
                { category: "Sports", min: 20, avg: 120, max: 800 },
                { category: "Beauty", min: 12, avg: 65, max: 350 },
                { category: "Books", min: 8, avg: 25, max: 150 }
            ],
            marginRange: [
                { category: "Electronics", min: 8, avg: 18, max: 35 },
                { category: "Clothing", min: 25, avg: 45, max: 70 },
                { category: "Home & Garden", min: 20, avg: 38, max: 55 },
                { category: "Sports", min: 22, avg: 40, max: 60 },
                { category: "Beauty", min: 35, avg: 55, max: 75 },
                { category: "Books", min: 15, avg: 30, max: 50 }
            ],
            inventoryRange: [
                { category: "Electronics", min: 50, avg: 250, max: 800 },
                { category: "Clothing", min: 200, avg: 1500, max: 5000 },
                { category: "Home & Garden", min: 100, avg: 450, max: 1200 },
                { category: "Sports", min: 150, avg: 680, max: 2000 },
                { category: "Beauty", min: 300, avg: 1200, max: 3500 },
                { category: "Books", min: 500, avg: 2500, max: 8000 }
            ]
        },
        categoryAnalysis: [
            { category: "Electronics", totalProducts: 245, activeListings: 218, outOfStock: 27, avgRating: 4.5, totalReviews: 12500, returnRate: 3.2, conversionRate: 4.8 },
            { category: "Clothing", totalProducts: 1850, activeListings: 1720, outOfStock: 130, avgRating: 4.2, totalReviews: 28900, returnRate: 8.5, conversionRate: 3.2 },
            { category: "Home & Garden", totalProducts: 680, activeListings: 625, outOfStock: 55, avgRating: 4.4, totalReviews: 8200, returnRate: 4.1, conversionRate: 3.8 },
            { category: "Sports", totalProducts: 520, activeListings: 485, outOfStock: 35, avgRating: 4.6, totalReviews: 6500, returnRate: 2.8, conversionRate: 4.2 },
            { category: "Beauty", totalProducts: 920, activeListings: 870, outOfStock: 50, avgRating: 4.3, totalReviews: 15600, returnRate: 5.2, conversionRate: 3.5 },
            { category: "Books", totalProducts: 3200, activeListings: 3150, outOfStock: 50, avgRating: 4.7, totalReviews: 9800, returnRate: 1.2, conversionRate: 5.1 }
        ],
        categoryAnalysisTotals: { totalProducts: 7415, activeListings: 7068, outOfStock: 347, avgRating: 4.45, totalReviews: 81500, returnRate: 4.2, conversionRate: 4.1 },
        regionalPerformance: [
            { region: "North America", customers: 12500, orders: 18500, revenue: 5120000, avgOrderValue: 276.76, growthRate: 28.5 },
            { region: "Europe", customers: 8900, orders: 13800, revenue: 3850000, avgOrderValue: 278.99, growthRate: 22.3 },
            { region: "Asia Pacific", customers: 5200, orders: 8900, revenue: 2480000, avgOrderValue: 278.65, growthRate: 35.8 },
            { region: "Middle East", customers: 1450, orders: 3200, revenue: 890000, avgOrderValue: 278.13, growthRate: 18.2 },
            { region: "Latin America", customers: 406, orders: 1492, revenue: 507563, avgOrderValue: 340.19, growthRate: 45.6 }
        ],
        recentOrders: [
            { orderId: "ORD-78542", customer: "John Smith", product: "iPhone 15 Pro", amount: 1149, status: "Delivered", date: "2025-12-26" },
            { orderId: "ORD-78543", customer: "Emma Wilson", product: "Nike Air Max", amount: 160, status: "Shipped", date: "2025-12-26" },
            { orderId: "ORD-78544", customer: "Michael Brown", product: "MacBook Air M3", amount: 1199, status: "Processing", date: "2025-12-25" },
            { orderId: "ORD-78545", customer: "Sarah Davis", product: "Dyson V15", amount: 699, status: "Pending", date: "2025-12-25" },
            { orderId: "ORD-78546", customer: "James Johnson", product: "PlayStation 5", amount: 499, status: "Delivered", date: "2025-12-24" },
            { orderId: "ORD-78547", customer: "Lisa Anderson", product: "AirPods Pro", amount: 249, status: "Shipped", date: "2025-12-24" }
        ],
        conversionFunnel: [
            { stage: "Site Visitors", count: 450000 },
            { stage: "Product Views", count: 180000 },
            { stage: "Add to Cart", count: 72000 },
            { stage: "Checkout Started", count: 54000 },
            { stage: "Purchase Complete", count: 45892 }
        ],
        customerSegments: [
            { segment: "New Customers", count: 8450, revenue: 2150000, color: "#6366F1" },
            { segment: "Returning", count: 15200, revenue: 6850000, color: "#10B981" },
            { segment: "VIP", count: 3200, revenue: 2950000, color: "#F59E0B" },
            { segment: "Wholesale", count: 1606, revenue: 897563, color: "#EC4899" }
        ],
        shippingPerformance: { onTime: 38450, delayed: 4560, returned: 2882 }
    };
}

// Initialize Filters
function initializeFilters() {
    const filters = dashboardData.filters;
    populateSelect('categoryFilter', filters.categories);
    populateSelect('regionFilter', filters.regions);
    populateSelect('statusFilter', filters.status);
}

function populateSelect(selectId, options) {
    const select = document.getElementById(selectId);
    if (!select) return;
    options.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt;
        option.textContent = opt;
        select.appendChild(option);
    });
}

// Filter State
let activeFilters = {
    category: '',
    region: '',
    status: ''
};

// Filter Functions
function applyFilters() {
    activeFilters = {
        category: document.getElementById('categoryFilter').value,
        region: document.getElementById('regionFilter').value,
        status: document.getElementById('statusFilter').value
    };
    
    // Show filter applied notification
    showNotification('Filters applied successfully!');
    
    // Update charts based on filters
    filterCharts();
    filterKPIs();
}

function clearFilters() {
    document.getElementById('categoryFilter').selectedIndex = 0;
    document.getElementById('regionFilter').selectedIndex = 0;
    document.getElementById('statusFilter').selectedIndex = 0;
    
    activeFilters = { category: '', region: '', status: '' };
    
    // Reset to original data
    resetChartsToOriginal();
    resetKPIsToOriginal();
    
    showNotification('Filters cleared!');
}

// Filter Charts based on selected filters
function filterCharts() {
    const hasFilters = activeFilters.category || activeFilters.region || activeFilters.status;
    
    if (!hasFilters) {
        resetChartsToOriginal();
        return;
    }
    
    // Calculate filter multiplier based on selection
    let multiplier = 1;
    if (activeFilters.category) {
        const categoryData = dashboardData.revenueByCategory.find(c => c.category === activeFilters.category);
        if (categoryData) {
            multiplier = categoryData.revenue / dashboardData.revenueByCategory.reduce((sum, c) => sum + c.revenue, 0);
            multiplier = Math.max(0.15, multiplier); // Minimum 15%
        }
    }
    
    // Update Revenue by Category Chart - highlight selected
    if (charts.revenueByCategory && activeFilters.category) {
        const data = dashboardData.revenueByCategory;
        const newColors = data.map(d => 
            d.category === activeFilters.category ? d.color : d.color + '40'
        );
        charts.revenueByCategory.data.datasets[0].backgroundColor = newColors;
        charts.revenueByCategory.update('active');
    }
    
    // Update Revenue Trend with filtered data
    if (charts.revenueTrend) {
        const originalData = dashboardData.monthlyRevenue;
        charts.revenueTrend.data.datasets[0].data = originalData.map(d => Math.round(d.revenue * multiplier));
        charts.revenueTrend.update('active');
    }
    
    // Update Orders by Status if status filter is applied
    if (charts.ordersByStatus && activeFilters.status) {
        const data = dashboardData.ordersByStatus;
        const newColors = data.map(d => 
            d.status === activeFilters.status ? d.color : d.color + '40'
        );
        charts.ordersByStatus.data.datasets[0].backgroundColor = newColors;
        charts.ordersByStatus.update('active');
    }
}

// Filter KPIs based on selected filters
function filterKPIs() {
    const hasFilters = activeFilters.category || activeFilters.region || activeFilters.status;
    
    if (!hasFilters) {
        resetKPIsToOriginal();
        return;
    }
    
    const overview = dashboardData.overview;
    let multiplier = 1;
    
    // Calculate multiplier based on category selection
    if (activeFilters.category) {
        const categoryData = dashboardData.revenueByCategory.find(c => c.category === activeFilters.category);
        if (categoryData) {
            multiplier = categoryData.revenue / dashboardData.revenueByCategory.reduce((sum, c) => sum + c.revenue, 0);
        }
    }
    
    // Calculate multiplier based on region selection
    if (activeFilters.region) {
        const regionData = dashboardData.revenueByRegion.find(r => r.region === activeFilters.region);
        if (regionData) {
            const regionMultiplier = regionData.revenue / dashboardData.revenueByRegion.reduce((sum, r) => sum + r.revenue, 0);
            multiplier = multiplier * regionMultiplier * 5; // Adjust for combined filters
        }
    }
    
    multiplier = Math.max(0.1, Math.min(1, multiplier)); // Keep between 10% and 100%
    
    const filteredRevenue = Math.round(overview.totalRevenue.value * multiplier);
    const filteredOrders = Math.round(overview.totalOrders.value * multiplier);
    const filteredCustomers = Math.round(overview.totalCustomers.value * multiplier);
    
    document.getElementById('totalRevenue').textContent = '$' + formatNumber(filteredRevenue);
    document.getElementById('totalOrders').textContent = formatNumber(filteredOrders);
    document.getElementById('totalCustomers').textContent = formatNumber(filteredCustomers);
    document.getElementById('avgOrderValue').textContent = '$' + overview.avgOrderValue.value.toFixed(2);
}

// Reset charts to original data
function resetChartsToOriginal() {
    // Reset Revenue by Category
    if (charts.revenueByCategory) {
        const data = dashboardData.revenueByCategory;
        charts.revenueByCategory.data.datasets[0].backgroundColor = data.map(d => d.color);
        charts.revenueByCategory.data.datasets[0].data = data.map(d => d.revenue);
        charts.revenueByCategory.update('active');
    }
    
    // Reset Revenue Trend
    if (charts.revenueTrend) {
        const data = dashboardData.monthlyRevenue;
        charts.revenueTrend.data.datasets[0].data = data.map(d => d.revenue);
        charts.revenueTrend.update('active');
    }
    
    // Reset Orders by Status
    if (charts.ordersByStatus) {
        const data = dashboardData.ordersByStatus;
        charts.ordersByStatus.data.datasets[0].backgroundColor = data.map(d => d.color);
        charts.ordersByStatus.data.datasets[0].data = data.map(d => d.count);
        charts.ordersByStatus.update('active');
    }
}

// Reset KPIs to original values
function resetKPIsToOriginal() {
    const overview = dashboardData.overview;
    document.getElementById('totalRevenue').textContent = '$' + formatNumber(overview.totalRevenue.value);
    document.getElementById('totalOrders').textContent = formatNumber(overview.totalOrders.value);
    document.getElementById('totalCustomers').textContent = formatNumber(overview.totalCustomers.value);
    document.getElementById('avgOrderValue').textContent = '$' + overview.avgOrderValue.value.toFixed(2);
}

// Show notification
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
        </svg>
        ${message}
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Export Report Function
function exportReport() {
    const overview = dashboardData.overview;
    const categories = dashboardData.revenueByCategory;
    const regions = dashboardData.revenueByRegion;
    const orders = dashboardData.ordersByStatus;
    
    // Create CSV content
    let csvContent = "E-COMMERCE DASHBOARD REPORT\n";
    csvContent += "Generated: " + new Date().toLocaleString() + "\n\n";
    
    // Overview Section
    csvContent += "=== OVERVIEW ===\n";
    csvContent += "Metric,Value,Change\n";
    csvContent += `Total Revenue,$${formatNumber(overview.totalRevenue.value)},+${overview.totalRevenue.change}%\n`;
    csvContent += `Total Orders,${formatNumber(overview.totalOrders.value)},+${overview.totalOrders.change}%\n`;
    csvContent += `Total Customers,${formatNumber(overview.totalCustomers.value)},+${overview.totalCustomers.change}%\n`;
    csvContent += `Avg Order Value,$${overview.avgOrderValue.value.toFixed(2)},+${overview.avgOrderValue.change}%\n\n`;
    
    // Revenue by Category
    csvContent += "=== REVENUE BY CATEGORY ===\n";
    csvContent += "Category,Revenue,Orders\n";
    categories.forEach(c => {
        csvContent += `${c.category},$${formatNumber(c.revenue)},${formatNumber(c.orders)}\n`;
    });
    csvContent += "\n";
    
    // Revenue by Region
    csvContent += "=== REVENUE BY REGION ===\n";
    csvContent += "Region,Revenue,Orders\n";
    regions.forEach(r => {
        csvContent += `${r.region},$${formatNumber(r.revenue)},${formatNumber(r.orders)}\n`;
    });
    csvContent += "\n";
    
    // Orders by Status
    csvContent += "=== ORDERS BY STATUS ===\n";
    csvContent += "Status,Count\n";
    orders.forEach(o => {
        csvContent += `${o.status},${formatNumber(o.count)}\n`;
    });
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `ecommerce_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Report exported successfully!');
}

// Initialize All Charts
function initializeCharts() {
    createRevenueByCategoryChart();
    createTopProductsChart();
    createRevenueTrendChart();
    createOrdersByStatusChart();
    createPaymentMethodsChart();
    createShippingPerformanceChart();
    createPriceRangeChart();
    createMarginRangeChart();
    createInventoryRangeChart();
    createOrderVolumeChart();
    createCustomerAcquisitionChart();
    createCustomerSegmentsChart();
    createRevenueByRegionChart();
    createConversionFunnelChart();
    createRevenueOrdersTrendChart();
    createTopCategoriesChart();
}

// Chart color configuration
const chartColors = {
    primary: '#6366F1',
    secondary: '#EC4899',
    accent: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
    purple: '#8B5CF6',
    cyan: '#06B6D4',
    grid: 'rgba(148, 163, 184, 0.1)',
    text: '#94A3B8'
};

// 1. Revenue by Category Donut Chart
function createRevenueByCategoryChart() {
    const ctx = document.getElementById('revenueByCategoryChart');
    if (!ctx) return;
    
    const data = dashboardData.revenueByCategory;
    
    charts.revenueByCategory = new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: data.map(d => d.category),
            datasets: [{
                data: data.map(d => d.revenue),
                backgroundColor: data.map(d => d.color),
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E293B',
                    titleFont: { family: 'Plus Jakarta Sans', size: 12 },
                    bodyFont: { family: 'JetBrains Mono', size: 11 },
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: ctx => '$' + formatNumber(ctx.raw)
                    }
                }
            }
        }
    });
    
    const legend = document.getElementById('categoryLegend');
    if (legend) {
        legend.innerHTML = data.map(d => `
            <span class="legend-item">
                <span class="legend-color" style="background: ${d.color}"></span>
                ${d.category}
            </span>
        `).join('');
    }
}

// 2. Top Products Donut Chart
function createTopProductsChart() {
    const ctx = document.getElementById('topProductsChart');
    if (!ctx) return;
    
    const data = dashboardData.topProducts.slice(0, 6);
    
    charts.topProducts = new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: data.map(d => d.product),
            datasets: [{
                data: data.map(d => d.revenue),
                backgroundColor: data.map(d => d.color),
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E293B',
                    callbacks: { label: ctx => '$' + formatNumber(ctx.raw) }
                }
            }
        }
    });
    
    const legend = document.getElementById('productLegend');
    if (legend) {
        legend.innerHTML = data.map(d => `
            <span class="legend-item">
                <span class="legend-color" style="background: ${d.color}"></span>
                ${d.product}
            </span>
        `).join('');
    }
}

// 3. Revenue Trend Line Chart
function createRevenueTrendChart() {
    const ctx = document.getElementById('revenueTrendChart');
    if (!ctx) return;
    
    const data = dashboardData.monthlyRevenue;
    
    charts.revenueTrend = new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: data.map(d => d.month),
            datasets: [{
                label: 'Revenue',
                data: data.map(d => d.revenue),
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: '#1E293B',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E293B',
                    callbacks: { label: ctx => '$' + formatNumber(ctx.raw) }
                }
            },
            scales: {
                x: {
                    grid: { color: chartColors.grid },
                    ticks: { color: chartColors.text, font: { family: 'Plus Jakarta Sans', size: 11 } }
                },
                y: {
                    beginAtZero: true,
                    grid: { color: chartColors.grid },
                    ticks: {
                        color: chartColors.text,
                        font: { family: 'JetBrains Mono', size: 10 },
                        callback: value => '$' + formatCompact(value)
                    }
                }
            },
            interaction: { intersect: false, mode: 'index' }
        }
    });
}

// 4. Orders by Status Bar Chart
function createOrdersByStatusChart() {
    const ctx = document.getElementById('ordersByStatusChart');
    if (!ctx) return;
    
    const data = dashboardData.ordersByStatus;
    
    charts.ordersByStatus = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.status),
            datasets: [{
                data: data.map(d => d.count),
                backgroundColor: data.map(d => d.color),
                borderRadius: 6,
                barThickness: 40
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text } },
                y: {
                    beginAtZero: true,
                    grid: { color: chartColors.grid },
                    ticks: { color: chartColors.text, callback: value => formatCompact(value) }
                }
            }
        }
    });
}

// 5. Payment Methods Donut Chart
function createPaymentMethodsChart() {
    const ctx = document.getElementById('paymentMethodsChart');
    if (!ctx) return;
    
    const data = dashboardData.paymentMethods;
    
    charts.paymentMethods = new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: data.map(d => d.method),
            datasets: [{
                data: data.map(d => d.amount),
                backgroundColor: data.map(d => d.color),
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: { display: true, position: 'bottom', labels: { color: chartColors.text, padding: 15, font: { size: 10 } } }
            }
        }
    });
}

// 6. Shipping Performance Donut Chart
function createShippingPerformanceChart() {
    const ctx = document.getElementById('shippingPerformanceChart');
    if (!ctx) return;
    
    const data = dashboardData.shippingPerformance;
    
    charts.shippingPerformance = new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['On-Time', 'Delayed', 'Returned'],
            datasets: [{
                data: [data.onTime, data.delayed, data.returned],
                backgroundColor: [chartColors.accent, chartColors.warning, chartColors.danger],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: { legend: { display: false } }
        }
    });
}

// 7. Price Range Candlestick Chart
function createPriceRangeChart() {
    const ctx = document.getElementById('priceRangeChart');
    if (!ctx) return;
    
    const data = dashboardData.productMetrics.priceRange;
    
    charts.priceRange = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.category),
            datasets: [
                { label: 'Min-Avg', data: data.map(d => [d.min, d.avg]), backgroundColor: chartColors.primary, borderRadius: 4, barThickness: 24 },
                { label: 'Avg-Max', data: data.map(d => [d.avg, d.max]), backgroundColor: chartColors.secondary, borderRadius: 4, barThickness: 24 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const d = data[context.dataIndex];
                            return [`Min: $${d.min}`, `Avg: $${d.avg}`, `Max: $${d.max}`];
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text } },
                y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: v => '$' + v } }
            }
        }
    });
}

// 8. Margin Range Chart
function createMarginRangeChart() {
    const ctx = document.getElementById('marginRangeChart');
    if (!ctx) return;
    
    const data = dashboardData.productMetrics.marginRange;
    
    charts.marginRange = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.category),
            datasets: [
                { label: 'Min-Avg', data: data.map(d => [d.min, d.avg]), backgroundColor: chartColors.accent, borderRadius: 4, barThickness: 24 },
                { label: 'Avg-Max', data: data.map(d => [d.avg, d.max]), backgroundColor: chartColors.cyan, borderRadius: 4, barThickness: 24 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text } },
                y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: v => v + '%' } }
            }
        }
    });
}

// 9. Inventory Range Chart
function createInventoryRangeChart() {
    const ctx = document.getElementById('inventoryRangeChart');
    if (!ctx) return;
    
    const data = dashboardData.productMetrics.inventoryRange;
    
    charts.inventoryRange = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.category),
            datasets: [
                { label: 'Min-Avg', data: data.map(d => [d.min, d.avg]), backgroundColor: chartColors.warning, borderRadius: 4, barThickness: 24 },
                { label: 'Avg-Max', data: data.map(d => [d.avg, d.max]), backgroundColor: chartColors.purple, borderRadius: 4, barThickness: 24 }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text } },
                y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text } }
            }
        }
    });
}

// 10. Order Volume Chart
function createOrderVolumeChart() {
    const ctx = document.getElementById('orderVolumeChart');
    if (!ctx) return;
    
    const data = dashboardData.ordersByStatus;
    
    charts.orderVolume = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.status),
            datasets: [{
                label: 'Orders',
                data: data.map(d => d.count),
                backgroundColor: data.map(d => d.color),
                borderRadius: 8,
                barThickness: 60
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text, font: { size: 12 } } },
                y: { beginAtZero: true, grid: { color: chartColors.grid }, ticks: { color: chartColors.text } }
            }
        }
    });
}

// 11. Customer Acquisition Chart
function createCustomerAcquisitionChart() {
    const ctx = document.getElementById('customerAcquisitionChart');
    if (!ctx) return;
    
    const data = dashboardData.customerAcquisition;
    
    charts.customerAcquisition = new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: data.map(d => d.month),
            datasets: [
                {
                    label: 'New Customers',
                    data: data.map(d => d.newCustomers),
                    borderColor: chartColors.primary,
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Returning Customers',
                    data: data.map(d => d.returningCustomers),
                    borderColor: chartColors.accent,
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top', labels: { color: chartColors.text } } },
            scales: {
                x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text } },
                y: { beginAtZero: true, grid: { color: chartColors.grid }, ticks: { color: chartColors.text } }
            }
        }
    });
}

// 12. Customer Segments Chart
function createCustomerSegmentsChart() {
    const ctx = document.getElementById('customerSegmentsChart');
    if (!ctx) return;
    
    const data = dashboardData.customerSegments;
    
    charts.customerSegments = new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: data.map(d => d.segment),
            datasets: [{
                data: data.map(d => d.count),
                backgroundColor: data.map(d => d.color),
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: { legend: { display: true, position: 'bottom', labels: { color: chartColors.text, padding: 12 } } }
        }
    });
}

// 13. Revenue by Region Chart
function createRevenueByRegionChart() {
    const ctx = document.getElementById('revenueByRegionChart');
    if (!ctx) return;
    
    const data = dashboardData.revenueByRegion;
    
    charts.revenueByRegion = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.region),
            datasets: [{
                label: 'Revenue',
                data: data.map(d => d.revenue),
                backgroundColor: [chartColors.primary, chartColors.secondary, chartColors.accent, chartColors.warning, chartColors.purple],
                borderRadius: 6,
                barThickness: 35
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: v => '$' + formatCompact(v) } },
                y: { grid: { display: false }, ticks: { color: chartColors.text, font: { size: 10 } } }
            }
        }
    });
}

// 14. Conversion Funnel Chart
function createConversionFunnelChart() {
    const ctx = document.getElementById('conversionFunnelChart');
    if (!ctx) return;
    
    const data = dashboardData.conversionFunnel;
    const colors = [chartColors.primary, chartColors.purple, chartColors.secondary, chartColors.warning, chartColors.accent];
    
    charts.conversionFunnel = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.stage),
            datasets: [{
                data: data.map(d => d.count),
                backgroundColor: colors,
                borderRadius: 8,
                barThickness: 50
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: ctx => formatNumber(ctx.raw) + ' users' } }
            },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text, font: { size: 10 } } },
                y: { beginAtZero: true, grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: v => formatCompact(v) } }
            }
        }
    });
}

// 15. Revenue vs Orders Trend Chart
function createRevenueOrdersTrendChart() {
    const ctx = document.getElementById('revenueOrdersTrendChart');
    if (!ctx) return;
    
    const data = dashboardData.monthlyRevenue;
    
    charts.revenueOrdersTrend = new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: {
            labels: data.map(d => d.month),
            datasets: [
                {
                    label: 'Revenue',
                    data: data.map(d => d.revenue),
                    borderColor: chartColors.primary,
                    backgroundColor: 'transparent',
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Orders',
                    data: data.map(d => d.orders),
                    borderColor: chartColors.accent,
                    backgroundColor: 'transparent',
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true, position: 'top', labels: { color: chartColors.text } } },
            scales: {
                x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text } },
                y: { position: 'left', grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: v => '$' + formatCompact(v) } },
                y1: { position: 'right', grid: { display: false }, ticks: { color: chartColors.text } }
            }
        }
    });
}

// 16. Top Categories Chart
function createTopCategoriesChart() {
    const ctx = document.getElementById('topCategoriesChart');
    if (!ctx) return;
    
    const data = dashboardData.revenueByCategory;
    
    charts.topCategories = new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: data.map(d => d.category),
            datasets: [{
                data: data.map(d => d.revenue),
                backgroundColor: data.map(d => d.color),
                borderRadius: 6,
                barThickness: 35
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: chartColors.text } },
                y: { beginAtZero: true, grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: v => '$' + formatCompact(v) } }
            }
        }
    });
}

// Initialize Tables
function initializeTables() {
    populateCategoryTable();
    populateRegionalTable();
    populateRecentOrdersTable();
}

// Populate Category Analysis Table
function populateCategoryTable() {
    const tbody = document.getElementById('categoryTableBody');
    const tfoot = document.getElementById('categoryTableFooter');
    if (!tbody) return;
    
    const data = dashboardData.categoryAnalysis;
    const totals = dashboardData.categoryAnalysisTotals;
    
    tbody.innerHTML = data.map(row => `
        <tr>
            <td>${row.category}</td>
            <td>${formatNumber(row.totalProducts)}</td>
            <td>${formatNumber(row.activeListings)}</td>
            <td>${row.outOfStock}</td>
            <td>⭐ ${row.avgRating}</td>
            <td>${formatNumber(row.totalReviews)}</td>
            <td>${row.returnRate}%</td>
            <td><span class="status-badge ${row.conversionRate >= 4 ? 'excellent' : 'moderate'}">${row.conversionRate}%</span></td>
        </tr>
    `).join('');
    
    if (tfoot) {
        tfoot.innerHTML = `
            <tr>
                <td>TOTAL</td>
                <td>${formatNumber(totals.totalProducts)}</td>
                <td>${formatNumber(totals.activeListings)}</td>
                <td>${totals.outOfStock}</td>
                <td>⭐ ${totals.avgRating}</td>
                <td>${formatNumber(totals.totalReviews)}</td>
                <td>${totals.returnRate}%</td>
                <td>${totals.conversionRate}%</td>
            </tr>
        `;
    }
}

// Populate Regional Table
function populateRegionalTable() {
    const tbody = document.getElementById('regionalTableBody');
    if (!tbody) return;
    
    const data = dashboardData.regionalPerformance;
    
    tbody.innerHTML = data.map(row => `
        <tr>
            <td>${row.region}</td>
            <td>${formatNumber(row.customers)}</td>
            <td>${formatNumber(row.orders)}</td>
            <td>$${formatNumber(row.revenue)}</td>
            <td>$${row.avgOrderValue.toFixed(2)}</td>
            <td><span class="growth-positive">+${row.growthRate}%</span></td>
        </tr>
    `).join('');
}

// Populate Recent Orders Table
function populateRecentOrdersTable() {
    const tbody = document.getElementById('recentOrdersBody');
    if (!tbody) return;
    
    const data = dashboardData.recentOrders;
    
    tbody.innerHTML = data.map(row => `
        <tr>
            <td>${row.orderId}</td>
            <td>${row.customer}</td>
            <td>${row.product}</td>
            <td>$${formatNumber(row.amount)}</td>
            <td>${row.date}</td>
            <td><span class="status-badge ${row.status.toLowerCase()}">${row.status}</span></td>
        </tr>
    `).join('');
}

// Setup Event Listeners
function setupEventListeners() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.dataset.tab;
            switchTab(tabId);
        });
    });
    
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.parentElement.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Export button event listener
    const exportBtn = document.querySelector('.btn-primary');
    if (exportBtn && exportBtn.textContent.includes('Export')) {
        exportBtn.addEventListener('click', exportReport);
    }
}

// Switch Tab
function switchTab(tabId) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.tab === tabId);
    });
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const targetContent = document.getElementById(tabId + '-tab');
    if (targetContent) targetContent.classList.add('active');
}

// Animate Elements
function animateElements() {
    const elements = document.querySelectorAll('.kpi-card, .chart-card, .stat-card');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = 'all 0.4s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Utility Functions
function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
}

function formatCompact(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toString();
}

// Global Functions
window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
window.exportReport = exportReport;
window.exportOrders = exportOrders;
window.exportCustomerData = exportCustomerData;

// Export Orders Function
function exportOrders() {
    const orders = dashboardData.recentOrders;
    const orderStatus = dashboardData.ordersByStatus;
    
    let csvContent = "ORDERS REPORT\n";
    csvContent += "Generated: " + new Date().toLocaleString() + "\n\n";
    
    // Order Status Summary
    csvContent += "=== ORDER STATUS SUMMARY ===\n";
    csvContent += "Status,Count\n";
    orderStatus.forEach(o => {
        csvContent += `${o.status},${formatNumber(o.count)}\n`;
    });
    csvContent += "\n";
    
    // Recent Orders
    csvContent += "=== RECENT ORDERS ===\n";
    csvContent += "Order ID,Customer,Product,Amount,Date,Status\n";
    orders.forEach(o => {
        csvContent += `${o.orderId},${o.customer},${o.product},$${o.amount},${o.date},${o.status}\n`;
    });
    
    downloadCSV(csvContent, 'orders_report');
    showNotification('Orders exported successfully!');
}

// Export Customer Data Function
function exportCustomerData() {
    const segments = dashboardData.customerSegments;
    const regional = dashboardData.regionalPerformance;
    const acquisition = dashboardData.customerAcquisition;
    
    let csvContent = "CUSTOMER DATA REPORT\n";
    csvContent += "Generated: " + new Date().toLocaleString() + "\n\n";
    
    // Customer Segments
    csvContent += "=== CUSTOMER SEGMENTS ===\n";
    csvContent += "Segment,Count,Revenue\n";
    segments.forEach(s => {
        csvContent += `${s.segment},${formatNumber(s.count)},$${formatNumber(s.revenue)}\n`;
    });
    csvContent += "\n";
    
    // Regional Performance
    csvContent += "=== REGIONAL PERFORMANCE ===\n";
    csvContent += "Region,Customers,Orders,Revenue,Avg Order Value,Growth Rate\n";
    regional.forEach(r => {
        csvContent += `${r.region},${formatNumber(r.customers)},${formatNumber(r.orders)},$${formatNumber(r.revenue)},$${r.avgOrderValue.toFixed(2)},${r.growthRate}%\n`;
    });
    csvContent += "\n";
    
    // Customer Acquisition Trend
    csvContent += "=== CUSTOMER ACQUISITION TREND ===\n";
    csvContent += "Month,New Customers,Returning Customers\n";
    acquisition.forEach(a => {
        csvContent += `${a.month},${formatNumber(a.newCustomers)},${formatNumber(a.returningCustomers)}\n`;
    });
    
    downloadCSV(csvContent, 'customer_data_report');
    showNotification('Customer data exported successfully!');
}

// Helper function to download CSV
function downloadCSV(content, filename) {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


// Sidebar toggle functionality
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay') || createOverlay();
    const body = document.body;
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    body.classList.toggle('sidebar-open');
}

function createOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.onclick = toggleSidebar;
    document.body.appendChild(overlay);
    return overlay;
}

// Close sidebar when clicking on a nav item on mobile
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            toggleSidebar();
        }
    });
});

// Close sidebar when pressing escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar && sidebar.classList.contains('active')) {
            toggleSidebar();
        }
    }
});