// Fund.tires - Main JavaScript File
// Complete interactive functionality for the platform

class FundTires {
    constructor() {
        this.plsPrice = 0.0001;
        this.totalBurned = 1247;
        this.contributors = [];
        this.campaigns = [];
        this.isWalletConnected = false;
        this.currentAccount = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeTypedText();
        this.initializePriceChart();
        this.initializeBurnCalculator();
        this.loadMockData();
        this.startRealTimeUpdates();
    }
    
    setupEventListeners() {
        // Wallet connection
        document.getElementById('connectWallet')?.addEventListener('click', () => {
            this.connectWallet();
        });
        
        // Burn calculator
        const dailyVolumeInput = document.getElementById('dailyVolume');
        if (dailyVolumeInput) {
            dailyVolumeInput.addEventListener('input', () => {
                this.updateBurnProjections();
            });
        }
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
    
    initializeTypedText() {
        if (typeof Typed !== 'undefined') {
            new Typed('#typed-text', {
                strings: [
                    'Create campaigns in 30 seconds',
                    'Support causes in PLS',
                    'Watch burns reduce supply',
                    'Climb contributor rankings'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }
    
    initializePriceChart() {
        const chartElement = document.getElementById('priceChart');
        if (!chartElement || typeof echarts === 'undefined') return;
        
        const chart = echarts.init(chartElement);
        
        // Generate mock price data
        const data = this.generatePriceData();
        
        const option = {
            backgroundColor: 'transparent',
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                top: '10%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.map(item => item.time),
                axisLine: { show: false },
                axisTick: { show: false },
                axisLabel: { 
                    color: '#666',
                    fontSize: 10
                }
            },
            yAxis: {
                type: 'value',
                axisLine: { show: false },
                axisTick: { show: false },
                axisLabel: { 
                    color: '#666',
                    fontSize: 10,
                    formatter: '${value}'
                },
                splitLine: {
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            },
            series: [{
                data: data.map(item => item.price),
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: {
                    color: '#ff3d3d',
                    width: 3
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(255, 61, 61, 0.3)' },
                            { offset: 1, color: 'rgba(255, 61, 61, 0.05)' }
                        ]
                    }
                }
            }]
        };
        
        chart.setOption(option);
        
        // Resize chart on window resize
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }
    
    generatePriceData() {
        const data = [];
        let price = this.plsPrice;
        const now = new Date();
        
        for (let i = 23; i >= 0; i--) {
            const time = new Date(now.getTime() - i * 60 * 60 * 1000);
            price += (Math.random() - 0.5) * 0.00001;
            price = Math.max(0.00005, Math.min(0.0002, price));
            
            data.push({
                time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                price: price
            });
        }
        
        return data;
    }
    
    initializeBurnCalculator() {
        this.updateBurnProjections();
    }
    
    updateBurnProjections() {
        const dailyVolume = parseFloat(document.getElementById('dailyVolume')?.value) || 10000;
        const dailyBurn = dailyVolume * 0.01;
        const monthlyBurn = dailyBurn * 30;
        
        document.getElementById('dailyBurn').textContent = `${dailyBurn.toFixed(0)} PLS`;
        document.getElementById('monthlyBurn').textContent = `${monthlyBurn.toFixed(0)} PLS`;
    }
    
    async connectWallet() {
        try {
            if (typeof window.ethereum !== 'undefined') {
                const accounts = await window.ethereum.request({ 
                    method: 'eth_requestAccounts' 
                });
                
                if (accounts.length > 0) {
                    this.currentAccount = accounts[0];
                    this.isWalletConnected = true;
                    this.updateWalletUI();
                    this.showNotification('Wallet connected successfully!', 'success');
                }
            } else {
                this.showNotification('Please install MetaMask to connect your wallet.', 'warning');
            }
        } catch (error) {
            console.error('Wallet connection error:', error);
            this.showNotification('Failed to connect wallet. Please try again.', 'error');
        }
    }
    
    updateWalletUI() {
        const connectButton = document.getElementById('connectWallet');
        if (connectButton && this.currentAccount) {
            const shortAddress = `${this.currentAccount.substring(0, 6)}...${this.currentAccount.substring(38, 42)}`;
            connectButton.innerHTML = `
                <span class="flex items-center space-x-2">
                    <i class="fas fa-check-circle text-green-400"></i>
                    <span>${shortAddress}</span>
                </span>
            `;
        }
    }
    
    loadMockData() {
        // Mock contributors data
        this.contributors = [
            {
                address: '0x742d...8B4e',
                totalContributed: 15247,
                totalBurned: 152,
                rank: 1,
                tier: 'Platinum'
            },
            {
                address: '0xA107...9D27',
                totalContributed: 12891,
                totalBurned: 129,
                rank: 2,
                tier: 'Gold'
            },
            {
                address: '0x9D00...A020',
                totalContributed: 9654,
                totalBurned: 97,
                rank: 3,
                tier: 'Silver'
            }
        ];
        
        // Mock campaigns data
        this.campaigns = [
            {
                id: 1,
                title: 'Community Art Project',
                category: 'Creative',
                goal: 5000,
                raised: 3200,
                contributors: 45,
                daysLeft: 12,
                verified: true
            },
            {
                id: 2,
                title: 'Emergency Medical Fund',
                category: 'Emergency',
                goal: 10000,
                raised: 7500,
                contributors: 89,
                daysLeft: 5,
                verified: true
            },
            {
                id: 3,
                title: 'Tech Startup Launch',
                category: 'Business',
                goal: 25000,
                raised: 12000,
                contributors: 23,
                daysLeft: 28,
                verified: false
            }
        ];
    }
    
    startRealTimeUpdates() {
        // Update PLS price every 5 seconds
        setInterval(() => {
            this.updatePLSPrice();
        }, 5000);
        
        // Update burn total every 10 seconds
        setInterval(() => {
            this.updateBurnTotal();
        }, 10000);
    }
    
    updatePLSPrice() {
        // Simulate price movement
        const change = (Math.random() - 0.5) * 0.00001;
        this.plsPrice = Math.max(0.00005, Math.min(0.0002, this.plsPrice + change));
        
        const priceChange = ((change / this.plsPrice) * 100).toFixed(1);
        const changeElement = document.getElementById('priceChange');
        const priceElement = document.getElementById('currentPrice');
        
        if (priceElement) {
            priceElement.textContent = `$${this.plsPrice.toFixed(6)}`;
        }
        
        if (changeElement) {
            const isPositive = change > 0;
            changeElement.textContent = `${isPositive ? '+' : ''}${priceChange}%`;
            changeElement.className = `text-2xl font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`;
        }
    }
    
    updateBurnTotal() {
        // Simulate burn activity
        const newBurn = Math.floor(Math.random() * 10) + 1;
        this.totalBurned += newBurn;
        
        const burnElement = document.getElementById('burnTotal');
        if (burnElement) {
            burnElement.textContent = this.totalBurned.toLocaleString();
            
            // Add pulse animation
            burnElement.classList.add('pulse-animation');
            setTimeout(() => {
                burnElement.classList.remove('pulse-animation');
            }, 1000);
        }
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
        
        // Set colors based on type
        switch (type) {
            case 'success':
                notification.className += ' bg-green-600 text-white';
                break;
            case 'warning':
                notification.className += ' bg-yellow-600 text-white';
                break;
            case 'error':
                notification.className += ' bg-red-600 text-white';
                break;
            default:
                notification.className += ' bg-blue-600 text-white';
        }
        
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'warning' ? 'fa-exclamation-triangle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Utility functions for other pages
    formatAddress(address) {
        if (!address) return '0x0000...0000';
        return `${address.substring(0, 6)}...${address.substring(38, 42)}`;
    }
    
    formatPLS(amount) {
        return amount.toLocaleString();
    }
    
    formatUSD(plsAmount) {
        const usdValue = plsAmount * this.plsPrice;
        return `$${usdValue.toFixed(2)}`;
    }
    
    calculateBurn(amount) {
        return Math.floor(amount * 0.01);
    }
    
    // Campaign creation helpers
    validateCampaignData(data) {
        const errors = [];
        
        if (!data.title || data.title.length < 5) {
            errors.push('Title must be at least 5 characters');
        }
        
        if (!data.category) {
            errors.push('Please select a category');
        }
        
        if (!data.goal || data.goal < 100) {
            errors.push('Goal must be at least 100 PLS');
        }
        
        if (!data.duration || data.duration < 7 || data.duration > 90) {
            errors.push('Duration must be between 7-90 days');
        }
        
        if (!data.milestones || data.milestones < 1) {
            errors.push('At least 1 milestone required');
        }
        
        return errors;
    }
    
    calculateCreationFee(category) {
        const fees = {
            'Personal': 25,
            'Business': 50,
            'Charity': 15,
            'Emergency': 10,
            'Creative': 25
        };
        return fees[category] || 25;
    }
    
    // Staged funding calculations
    calculateStagedFunding(goal, milestones) {
        const stageAmount = Math.floor(goal / milestones);
        const depositPerStage = stageAmount;
        const totalDeposit = depositPerStage * milestones;
        
        return {
            stageAmount,
            depositPerStage,
            totalDeposit,
            stages: milestones
        };
    }
}

// Initialize the application
let fundTires;

document.addEventListener('DOMContentLoaded', () => {
    fundTires = new FundTires();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FundTires;
}