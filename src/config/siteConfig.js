/**
 * ============================================
 * SITE CONFIGURATION - HR Pro
 * ============================================
 * 
 * Chỉnh sửa tất cả thông tin website tại đây.
 * Sau khi sửa, lưu file và website sẽ tự động cập nhật.
 * 
 */

// ============================================
// THÔNG TIN CÔNG TY
// ============================================
export const COMPANY = {
    name: 'HR Pro',
    tagline: 'Nền tảng quản trị nhân sự #1 Việt Nam',
    description: 'Nền tảng quản trị nhân sự thông minh, giúp doanh nghiệp tối ưu hiệu suất và xây dựng văn hóa công ty tích cực.',
    founded: '2024',
    copyright: '© 2024 HR Pro. Bản quyền thuộc về HR Pro Vietnam.',
};

// ============================================
// THÔNG TIN LIÊN HỆ
// ============================================
export const CONTACT = {
    email: 'contact@hrpro.vn',
    salesEmail: 'sales@hrpro.vn',
    supportEmail: 'support@hrpro.vn',
    legalEmail: 'legal@hrpro.vn',
    privacyEmail: 'privacy@hrpro.vn',
    hotline: '1900 1234 56',
    hotlineHours: '8:00 - 22:00 (T2 - CN)',
    address: {
        building: 'Tầng 10, Tòa nhà ABC Tower',
        street: '123 Nguyễn Huệ, Quận 1, TP.HCM',
        full: 'Tầng 10, Tòa nhà ABC, Quận 1, TP.HCM',
    },
    social: {
        facebook: 'https://facebook.com/hrpro',
        linkedin: 'https://linkedin.com/company/hrpro',
        twitter: 'https://twitter.com/hrpro',
    },
};

// ============================================
// SỐ LIỆU THỐNG KÊ
// ============================================
export const STATS = {
    companies: '500+',
    companiesLabel: 'Doanh nghiệp tin dùng',
    employees: '10,000+',
    employeesLabel: 'Nhân viên được quản lý',
    tasks: '50,000+',
    tasksLabel: 'Tasks hoàn thành',
    uptime: '99.9%',
    uptimeLabel: 'Uptime hệ thống',
    rating: '4.9/5',
    ratingLabel: 'Đánh giá',
    ratingCount: '500+ đánh giá',
};

// ============================================
// TÍNH NĂNG
// ============================================
export const FEATURES = [
    {
        title: 'Quản lý Nhân sự',
        description: 'Theo dõi thông tin, phân quyền và tổ chức team linh hoạt. Hỗ trợ đa chi nhánh và phòng ban.',
        icon: 'Users',
        color: 'from-blue-500 to-blue-600',
    },
    {
        title: 'Quản lý Dự án',
        description: 'Phân công vai trò PM, Lead, Team. Theo dõi tiến độ và KPI real-time.',
        icon: 'FolderKanban',
        color: 'from-violet-500 to-violet-600',
    },
    {
        title: 'Dashboard Thông minh',
        description: 'Biểu đồ trực quan với Recharts. Cảnh báo hiệu suất và đề xuất cải thiện.',
        icon: 'BarChart3',
        color: 'from-emerald-500 to-emerald-600',
    },
    {
        title: 'Task Management',
        description: 'Giao việc, deadline, thương lượng gia hạn. Workflow thông minh tự động.',
        icon: 'CheckCircle',
        color: 'from-cyan-500 to-cyan-600',
    },
    {
        title: 'Coffee Reward',
        description: 'Hệ thống ghi nhận công sức độc đáo. Quy đổi thưởng tiền mặt cuối tháng.',
        icon: 'Coffee',
        color: 'from-amber-500 to-orange-500',
    },
    {
        title: 'Bảo mật Cao cấp',
        description: 'Phân quyền Admin/Leader/Staff. Mã hóa dữ liệu và audit log đầy đủ.',
        icon: 'Shield',
        color: 'from-rose-500 to-rose-600',
    },
];

// ============================================
// LỢI ÍCH
// ============================================
export const BENEFITS = [
    {
        title: 'Tăng 40% hiệu suất',
        description: 'Nhờ dashboard real-time và cảnh báo thông minh',
        icon: 'TrendingUp',
    },
    {
        title: 'Tiết kiệm 10+ giờ/tuần',
        description: 'Tự động hóa quy trình giao việc và báo cáo',
        icon: 'Clock',
    },
    {
        title: 'Nâng cao tinh thần team',
        description: 'Hệ thống Coffee Reward ghi nhận đóng góp',
        icon: 'Heart',
    },
    {
        title: 'Đánh giá công bằng',
        description: 'Metrics rõ ràng, không thiên vị',
        icon: 'Award',
    },
];

// ============================================
// BẢNG GIÁ
// ============================================
export const PRICING = {
    trialDays: 30,
    trialNote: 'Không cần thẻ tín dụng. Hủy bất cứ lúc nào.',
    plans: [
        {
            name: 'Starter',
            price: 'Miễn phí',
            period: 'mãi mãi',
            description: 'Phù hợp cho startup và team nhỏ',
            features: [
                'Tối đa 10 nhân viên',
                'Quản lý task cơ bản',
                'Dashboard tổng quan',
                'Hỗ trợ email',
            ],
            cta: 'Bắt đầu miễn phí',
            popular: false,
        },
        {
            name: 'Professional',
            price: '499.000đ',
            period: '/tháng',
            description: 'Dành cho doanh nghiệp vừa và nhỏ',
            features: [
                'Tối đa 50 nhân viên',
                'Quản lý dự án nâng cao',
                'Coffee Reward System',
                'Biểu đồ & Báo cáo',
                'Hỗ trợ ưu tiên 24/7',
                'API Access',
            ],
            cta: 'Dùng thử 30 ngày',
            popular: true,
        },
        {
            name: 'Enterprise',
            price: 'Liên hệ',
            period: '',
            description: 'Giải pháp tùy chỉnh cho tổ chức lớn',
            features: [
                'Không giới hạn nhân viên',
                'Tích hợp SSO/SAML',
                'Dedicated server',
                'Custom development',
                'Account manager riêng',
                'SLA 99.99%',
            ],
            cta: 'Liên hệ tư vấn',
            popular: false,
        },
    ],
};

// ============================================
// ĐÁNH GIÁ KHÁCH HÀNG
// ============================================
export const TESTIMONIALS = [
    {
        name: 'Nguyễn Văn A',
        role: 'CEO, Tech Corp',
        content: 'HR Pro giúp chúng tôi quản lý 50+ nhân viên dễ dàng. Dashboard rất trực quan và dễ sử dụng.',
        avatar: 'A',
        rating: 5,
    },
    {
        name: 'Trần Thị B',
        role: 'HR Manager, Startup X',
        content: 'Tính năng Coffee Reward tuyệt vời! Nhân viên rất thích và tinh thần team cải thiện rõ rệt.',
        avatar: 'B',
        rating: 5,
    },
    {
        name: 'Lê Văn C',
        role: 'CTO, Agency Y',
        content: 'Tiết kiệm rất nhiều thời gian với task management. Đội ngũ support cũng rất nhiệt tình.',
        avatar: 'C',
        rating: 5,
    },
];

// ============================================
// TRANG GIỚI THIỆU
// ============================================
export const ABOUT = {
    mission: {
        title: 'Sứ mệnh',
        content: 'Đồng hành cùng doanh nghiệp Việt Nam trong hành trình chuyển đổi số quản lý nhân sự, giúp xây dựng đội ngũ gắn kết, hiệu suất cao và văn hóa công ty tích cực.',
    },
    vision: {
        title: 'Tầm nhìn',
        content: 'Trở thành nền tảng HR Tech hàng đầu Đông Nam Á, được tin dùng bởi hàng ngàn doanh nghiệp từ startup đến tập đoàn lớn.',
    },
    values: [
        {
            title: 'Con người là trọng tâm',
            description: 'Luôn đặt lợi ích người dùng lên hàng đầu',
            icon: 'Heart',
            color: 'from-rose-500 to-pink-500',
        },
        {
            title: 'Đổi mới liên tục',
            description: 'Không ngừng cải tiến và áp dụng công nghệ mới',
            icon: 'Zap',
            color: 'from-amber-500 to-orange-500',
        },
        {
            title: 'Chất lượng xuất sắc',
            description: 'Cam kết mang đến sản phẩm tốt nhất',
            icon: 'Award',
            color: 'from-emerald-500 to-green-500',
        },
        {
            title: 'Hợp tác win-win',
            description: 'Cùng khách hàng phát triển bền vững',
            icon: 'Users',
            color: 'from-blue-500 to-cyan-500',
        },
    ],
    whyChoose: [
        'Giao diện thân thiện, dễ sử dụng cho mọi đối tượng',
        'Tích hợp đầy đủ: Nhân sự, Dự án, Task, Reward',
        'Báo cáo và phân tích real-time với biểu đồ trực quan',
        'Coffee Reward - Hệ thống ghi nhận độc đáo tại Việt Nam',
        'Hỗ trợ 24/7 bởi đội ngũ chuyên gia',
        'Bảo mật cao cấp, tuân thủ tiêu chuẩn quốc tế',
    ],
    teams: ['CEO', 'CTO', 'Product', 'Engineering', 'Design', 'Support'],
};

// ============================================
// CÂU HỎI THƯỜNG GẶP - BẢNG GIÁ
// ============================================
export const PRICING_FAQ = [
    {
        question: 'Có thể hủy gói bất cứ lúc nào không?',
        answer: 'Có, bạn có thể hủy gói bất cứ lúc nào mà không mất phí. Tài khoản sẽ tiếp tục hoạt động đến hết chu kỳ thanh toán.',
    },
    {
        question: 'Có hỗ trợ thanh toán qua ngân hàng không?',
        answer: 'Chúng tôi hỗ trợ thanh toán qua thẻ tín dụng, chuyển khoản ngân hàng, và các ví điện tử phổ biến.',
    },
    {
        question: 'Dữ liệu có được bảo mật không?',
        answer: 'Dữ liệu được mã hóa AES-256 và lưu trữ trên server bảo mật. Chúng tôi tuân thủ các tiêu chuẩn bảo mật quốc tế.',
    },
    {
        question: 'Có thể nâng/hạ gói không?',
        answer: 'Có, bạn có thể thay đổi gói bất cứ lúc nào. Phần chênh lệch sẽ được tính toán tự động.',
    },
];

// ============================================
// CÂU HỎI THƯỜNG GẶP - HỖ TRỢ
// ============================================
export const SUPPORT_FAQ = [
    {
        question: 'Làm sao để thêm nhân viên mới?',
        answer: 'Vào mục Nhân sự > Thêm mới > Điền thông tin > Lưu. Bạn cũng có thể import danh sách từ file Excel.',
    },
    {
        question: 'Tôi quên mật khẩu, phải làm sao?',
        answer: 'Bấm vào "Quên mật khẩu" ở trang đăng nhập, nhập email và chúng tôi sẽ gửi link reset mật khẩu.',
    },
    {
        question: 'Làm sao để giao task cho nhân viên?',
        answer: 'Vào Công việc > Thêm task > Chọn người thực hiện > Đặt deadline > Lưu.',
    },
    {
        question: 'Coffee có quy đổi thành tiền thật không?',
        answer: 'Có! Mỗi Coffee = 20.000đ. Cuối tháng, số Coffee nhận được sẽ được quy đổi thành thưởng tiền mặt.',
    },
    {
        question: 'Làm sao để xem báo cáo hiệu suất?',
        answer: 'Vào Dashboard > Cuộn xuống phần "Biểu đồ Công việc" và "Cảnh báo Hiệu suất" để xem chi tiết.',
    },
    {
        question: 'Có thể xuất dữ liệu ra Excel không?',
        answer: 'Có, hầu hết các trang đều có nút "Xuất Excel" ở góc phải. Dữ liệu sẽ được tải về dạng .xlsx.',
    },
];

// ============================================
// KÊNH HỖ TRỢ
// ============================================
export const SUPPORT_CHANNELS = [
    {
        title: 'Live Chat',
        description: 'Trò chuyện với hỗ trợ viên',
        availability: '24/7',
        icon: 'MessageCircle',
        color: 'from-blue-500 to-cyan-500',
    },
    {
        title: 'Email',
        description: 'support@hrpro.vn',
        availability: 'Phản hồi trong 2h',
        icon: 'Mail',
        color: 'from-violet-500 to-purple-500',
    },
    {
        title: 'Hotline',
        description: '1900 1234 56',
        availability: '8:00 - 22:00',
        icon: 'Phone',
        color: 'from-emerald-500 to-green-500',
    },
];

// ============================================
// HƯỚNG DẪN SỬ DỤNG
// ============================================
export const GUIDE_CATEGORIES = [
    {
        title: 'Bắt đầu nhanh',
        description: 'Hướng dẫn thiết lập tài khoản và cấu hình ban đầu',
        icon: 'Zap',
        articles: [
            'Tạo tài khoản doanh nghiệp',
            'Thêm nhân viên',
            'Cấu hình phòng ban',
            'Phân quyền người dùng',
        ],
    },
    {
        title: 'Quản lý Nhân sự',
        description: 'Tất cả về quản lý thông tin và tổ chức nhân viên',
        icon: 'Users',
        articles: [
            'Thêm/sửa thông tin nhân viên',
            'Quản lý team',
            'Phân công vai trò',
            'Báo cáo nhân sự',
        ],
    },
    {
        title: 'Quản lý Dự án',
        description: 'Hướng dẫn tạo và theo dõi dự án hiệu quả',
        icon: 'FolderKanban',
        articles: [
            'Tạo dự án mới',
            'Phân công thành viên',
            'Theo dõi tiến độ',
            'Quản lý keyword SEO',
        ],
    },
    {
        title: 'Coffee Reward',
        description: 'Hệ thống ghi nhận và khen thưởng nhân viên',
        icon: 'Coffee',
        articles: [
            'Cách tặng Coffee',
            'Bảng xếp hạng',
            'Quy đổi thưởng',
            'Cài đặt giá trị Coffee',
        ],
    },
];

export const GUIDE_VIDEOS = [
    { title: 'Giới thiệu HR Pro', duration: '3:45' },
    { title: 'Tạo dự án đầu tiên', duration: '5:20' },
    { title: 'Sử dụng Dashboard', duration: '4:15' },
    { title: 'Coffee Reward System', duration: '6:30' },
];

// ============================================
// NAVIGATION MENU
// ============================================
export const NAV_LINKS = [
    { label: 'Giới thiệu', path: '/gioi-thieu/' },
    { label: 'Bảng giá', path: '/bang-gia/' },
    { label: 'Hướng dẫn', path: '/huong-dan/' },
    { label: 'Liên hệ', path: '/lien-he/' },
];

// ============================================
// FOOTER LINKS
// ============================================
export const FOOTER_LINKS = {
    product: [
        { label: 'Giới thiệu', path: '/gioi-thieu/' },
        { label: 'Bảng giá', path: '/bang-gia/' },
        { label: 'Hướng dẫn sử dụng', path: '/huong-dan/' },
        { label: 'Liên hệ', path: '/lien-he/' },
    ],
    support: [
        { label: 'Trung tâm trợ giúp', path: '/ho-tro/' },
        { label: 'Hướng dẫn sử dụng', path: '/huong-dan/' },
        { label: 'Video hướng dẫn', path: '/huong-dan/' },
        { label: 'Liên hệ hỗ trợ', path: '/lien-he/' },
    ],
    legal: [
        { label: 'Điều khoản sử dụng', path: '/dieu-khoan/' },
        { label: 'Chính sách bảo mật', path: '/bao-mat/' },
        { label: 'Liên hệ', path: '/lien-he/' },
    ],
};

// ============================================
// SEO & META
// ============================================
export const SEO = {
    siteName: 'HR Pro',
    siteUrl: 'https://hrpro.vn',
    defaultTitle: 'HR Pro - Nền tảng Quản trị Nhân sự Thông minh',
    defaultDescription: 'Giải pháp toàn diện giúp doanh nghiệp theo dõi hiệu suất, quản lý dự án và thúc đẩy văn hóa công ty.',
    keywords: ['quản lý nhân sự', 'HR software', 'task management', 'coffee reward', 'vietnam'],
};
