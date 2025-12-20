import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Plus, TrendingUp, Target, BarChart3, AlertTriangle, Trash2, Search, Upload, Activity } from 'lucide-react';
import Modal from '../components/common/Modal';

const KeywordDashboard = () => {
    const { id } = useParams();
    const { projects, keywords, addKeyword, deleteKeyword, addRankingEntry, currentUser, checkPermission, updateProject } = useStore();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isBulkImportOpen, setIsBulkImportOpen] = useState(false);
    const [isTrafficModalOpen, setIsTrafficModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isRankingModalOpen, setIsRankingModalOpen] = useState(false);
    const [selectedKeyword, setSelectedKeyword] = useState(null);
    const [bulkData, setBulkData] = useState('');
    const [bulkPreview, setBulkPreview] = useState([]);
    const [trafficBulkData, setTrafficBulkData] = useState('');
    const [trafficBulkPreview, setTrafficBulkPreview] = useState([]);
    const [hoveredDay, setHoveredDay] = useState(null);
    const [visibleMetrics, setVisibleMetrics] = useState({ sessions: true, pageviews: true, users: true });

    const project = projects.find(p => p.id === id);
    const projectKeywords = keywords.filter(kw => kw.projectId === id);
    const trafficData = project?.trafficHistory || [];

    // Filter by search
    const filteredKeywords = projectKeywords.filter(kw =>
        kw.keyword?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        kw.parentKeyword?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate Distribution
    const distribution = useMemo(() => {
        const buckets = { top3: 0, top5: 0, top10: 0, top15: 0, top20: 0, top30: 0, top50: 0, top100: 0, outOfTop: 0 };
        projectKeywords.forEach(kw => {
            const rank = kw.currentRanking;
            if (!rank || rank > 100) buckets.outOfTop++;
            else if (rank <= 3) buckets.top3++;
            else if (rank <= 5) buckets.top5++;
            else if (rank <= 10) buckets.top10++;
            else if (rank <= 15) buckets.top15++;
            else if (rank <= 20) buckets.top20++;
            else if (rank <= 30) buckets.top30++;
            else if (rank <= 50) buckets.top50++;
            else buckets.top100++;
        });
        return buckets;
    }, [projectKeywords]);

    const totalKeywords = projectKeywords.length;
    const kwInTop10 = distribution.top3 + distribution.top5 + distribution.top10;
    const kwInTop50 = kwInTop10 + distribution.top15 + distribution.top20 + distribution.top30 + distribution.top50;

    const handleAddKeyword = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addKeyword({
            projectId: id,
            parentKeyword: formData.get('parentKeyword'),
            keyword: formData.get('keyword'),
            urlTarget: formData.get('urlTarget'),
            urlDetected: formData.get('urlDetected') || '',
            contentType: formData.get('contentType'),
            currentRanking: parseInt(formData.get('currentRanking')) || null,
            searchVolume: parseInt(formData.get('searchVolume')) || 0
        });
        setIsAddModalOpen(false);
        e.target.reset();
    };

    const handleAddRanking = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addRankingEntry(selectedKeyword.id, {
            date: formData.get('date'),
            position: parseInt(formData.get('position'))
        });
        setIsRankingModalOpen(false);
    };

    const openRankingModal = (kw) => {
        setSelectedKeyword(kw);
        setIsRankingModalOpen(true);
    };

    // Bulk Import Logic
    const parseBulkData = (text) => {
        const lines = text.trim().split('\n');
        const parsedRows = [];
        for (const line of lines) {
            const cols = line.split('\t').length > 1 ? line.split('\t') : line.split(',');
            if (cols.length >= 2) {
                parsedRows.push({
                    parentKeyword: cols[0]?.trim() || '',
                    keyword: cols[1]?.trim() || '',
                    urlTarget: cols[2]?.trim() || '',
                    urlDetected: cols[3]?.trim() || '',
                    contentType: cols[4]?.trim() || 'Blog',
                    currentRanking: parseInt(cols[5]) || null,
                    searchVolume: parseInt(cols[6]) || 0
                });
            }
        }
        return parsedRows;
    };

    const handleBulkTextChange = (e) => {
        const text = e.target.value;
        setBulkData(text);
        setBulkPreview(parseBulkData(text));
    };

    const handleBulkImport = () => {
        bulkPreview.forEach(row => {
            addKeyword({ ...row, projectId: id });
        });
        setIsBulkImportOpen(false);
        setBulkData('');
        setBulkPreview([]);
    };

    // Traffic Logic
    const parseTrafficData = (text) => {
        const lines = text.trim().split('\n');
        const parsedRows = [];
        for (const line of lines) {
            const cols = line.split('\t').length > 1 ? line.split('\t') : line.split(',');
            if (cols.length >= 2) {
                // Try to parse date from various formats like YYYYMMDD or YYYY-MM-DD
                let dateStr = cols[1]?.trim() || '';
                if (dateStr.length === 8 && !dateStr.includes('-')) {
                    dateStr = `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`;
                }
                parsedRows.push({
                    date: dateStr,
                    sessions: parseInt(cols[2]) || 0,
                    pageviews: parseInt(cols[3]) || 0,
                    users: parseInt(cols[4]) || 0
                });
            }
        }
        return parsedRows;
    };

    const handleTrafficBulkTextChange = (e) => {
        const text = e.target.value;
        setTrafficBulkData(text);
        setTrafficBulkPreview(parseTrafficData(text));
    };

    const handleTrafficBulkImport = () => {
        // REPLACE all traffic data with newly imported data (not append)
        const sortedData = [...trafficBulkPreview].sort((a, b) => new Date(a.date) - new Date(b.date));
        updateProject(id, { trafficHistory: sortedData });
        setIsTrafficModalOpen(false);
        setTrafficBulkData('');
        setTrafficBulkPreview([]);
    };

    const handleClearTrafficData = () => {
        if (confirm('Xóa toàn bộ dữ liệu Traffic?')) {
            updateProject(id, { trafficHistory: [] });
        }
    };

    const handleAddTraffic = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newEntry = {
            date: formData.get('date'),
            sessions: parseInt(formData.get('sessions')) || 0,
            users: parseInt(formData.get('users')) || 0,
            pageviews: parseInt(formData.get('pageviews')) || 0
        };
        const updatedHistory = [...trafficData, newEntry].sort((a, b) => new Date(a.date) - new Date(b.date));
        updateProject(id, { trafficHistory: updatedHistory });
        setIsTrafficModalOpen(false);
    };

    if (!project) return <div className="p-8 text-center">Dự án không tồn tại.</div>;

    const canEdit = checkPermission('edit', 'project', project);
    const maxBucketValue = Math.max(...Object.values(distribution), 1);
    const maxTraffic = trafficData.length > 0 ? Math.max(...trafficData.map(t => t.sessions)) : 100;

    return (
        <div className="space-y-6 fade-in pb-20">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-4">
                    <Link to={`/projects/${id}`} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Keyword Dashboard</h1>
                        <p className="text-slate-500 text-sm">{project.name}</p>
                    </div>
                </div>
                {canEdit && (
                    <div className="flex gap-2">
                        <button onClick={() => setIsTrafficModalOpen(true)} className="bg-white hover:bg-slate-50 text-blue-600 border border-blue-200 px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm transition-colors">
                            <Activity className="w-4 h-4" /> Import Traffic
                        </button>
                        <button onClick={() => setIsBulkImportOpen(true)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium shadow-lg shadow-green-600/30">
                            <Upload className="w-4 h-4" /> Import Key
                        </button>
                        <button onClick={() => setIsAddModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium shadow-lg shadow-blue-600/30">
                            <Plus className="w-4 h-4" /> Thêm từ khóa
                        </button>
                    </div>
                )}
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><Target className="w-4 h-4" /></div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Tổng KW</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">{totalKeywords}</p>
                </div>

                {[
                    { label: 'Top 3', value: distribution.top3, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Top 5', value: distribution.top3 + distribution.top5, color: 'text-green-500', bg: 'bg-green-50' },
                    { label: 'Top 10', value: kwInTop10, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: 'Top 15', value: kwInTop10 + distribution.top15, color: 'text-yellow-500', bg: 'bg-yellow-50' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <div className={`p-1.5 ${stat.bg} ${stat.color} rounded-lg`}><TrendingUp className="w-4 h-4" /></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">{stat.label}</span>
                        </div>
                        <div className="flex items-end gap-2">
                            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                            <p className="text-xs font-medium text-slate-400 mb-1">
                                ({totalKeywords > 0 ? Math.round((stat.value / totalKeywords) * 100) : 0}%)
                            </p>
                        </div>
                    </div>
                ))}

                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-red-50 text-red-600 rounded-lg"><AlertTriangle className="w-4 h-4" /></div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Canibal</span>
                    </div>
                    <div className="flex items-end gap-2">
                        <p className="text-2xl font-bold text-red-600">
                            {projectKeywords.filter(kw => kw.urlTarget && kw.urlDetected && kw.urlTarget !== kw.urlDetected).length}
                        </p>
                        <p className="text-xs font-medium text-slate-400 mb-1">
                            ({totalKeywords > 0 ? Math.round((projectKeywords.filter(kw => kw.urlTarget && kw.urlDetected && kw.urlTarget !== kw.urlDetected).length / totalKeywords) * 100) : 0}%)
                        </p>
                    </div>
                </div>
            </div>

            {/* Traffic Chart - Google Search Console Style */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">

                {/* Metric Cards - Interactive Toggles */}
                <div className="flex items-center gap-4 mb-2 select-none">
                    {/* Sessions Card */}
                    <div
                        onClick={() => setVisibleMetrics(prev => ({ ...prev, sessions: !prev.sessions }))}
                        className={`px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${visibleMetrics.sessions ? 'bg-blue-50 border-blue-200 opacity-100' : 'bg-slate-50 border-slate-100 opacity-50 grayscale'}`}
                    >
                        <p className={`text-2xl font-bold ${visibleMetrics.sessions ? 'text-blue-600' : 'text-slate-400'}`}>
                            {trafficData.reduce((sum, d) => sum + (d.sessions || 0), 0).toLocaleString()}
                        </p>
                        <p className={`text-xs flex items-center gap-1 ${visibleMetrics.sessions ? 'text-blue-600' : 'text-slate-400'}`}>
                            <span className={`w-2 h-2 rounded-full ${visibleMetrics.sessions ? 'bg-blue-500' : 'bg-slate-400'}`}></span> Sessions
                        </p>
                    </div>

                    {/* Pageviews Card */}
                    <div
                        onClick={() => setVisibleMetrics(prev => ({ ...prev, pageviews: !prev.pageviews }))}
                        className={`px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${visibleMetrics.pageviews ? 'bg-green-50 border-green-200 opacity-100' : 'bg-slate-50 border-slate-100 opacity-50 grayscale'}`}
                    >
                        <p className={`text-2xl font-bold ${visibleMetrics.pageviews ? 'text-green-600' : 'text-slate-400'}`}>
                            {trafficData.reduce((sum, d) => sum + (d.pageviews || 0), 0).toLocaleString()}
                        </p>
                        <p className={`text-xs flex items-center gap-1 ${visibleMetrics.pageviews ? 'text-green-600' : 'text-slate-400'}`}>
                            <span className={`w-2 h-2 rounded-full ${visibleMetrics.pageviews ? 'bg-green-500' : 'bg-slate-400'}`}></span> Pageviews
                        </p>
                    </div>

                    {/* Users Card */}
                    <div
                        onClick={() => setVisibleMetrics(prev => ({ ...prev, users: !prev.users }))}
                        className={`px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${visibleMetrics.users ? 'bg-purple-50 border-purple-200 opacity-100' : 'bg-slate-50 border-slate-100 opacity-50 grayscale'}`}
                    >
                        <p className={`text-2xl font-bold ${visibleMetrics.users ? 'text-purple-600' : 'text-slate-400'}`}>
                            {trafficData.reduce((sum, d) => sum + (d.users || 0), 0).toLocaleString()}
                        </p>
                        <p className={`text-xs flex items-center gap-1 ${visibleMetrics.users ? 'text-purple-600' : 'text-slate-400'}`}>
                            <span className={`w-2 h-2 rounded-full ${visibleMetrics.users ? 'bg-purple-500' : 'bg-slate-400'}`}></span> Users
                        </p>
                    </div>

                    <div className="ml-auto">
                        {canEdit && trafficData.length > 0 && (
                            <button onClick={handleClearTrafficData} className="text-xs text-red-500 hover:underline font-medium">Xóa dữ liệu</button>
                        )}
                    </div>
                </div>

                {trafficData.length === 0 ? (
                    <p className="text-slate-400 text-sm text-center py-8">Chưa có dữ liệu traffic. Bấm "Import Traffic" ở trên để nhập.</p>
                ) : (() => {
                    // Use actual data sorted by date (last 30 entries)
                    const sortedData = [...trafficData].sort((a, b) => new Date(a.date) - new Date(b.date));
                    const data = sortedData.slice(-30); // Last 30 days

                    if (data.length === 0) return null;

                    const maxSessions = Math.max(...data.map(d => d.sessions || 0), 1);
                    const maxPageviews = Math.max(...data.map(d => d.pageviews || 0), 1);
                    const maxUsers = Math.max(...data.map(d => d.users || 0), 1);
                    const maxValue = Math.max(
                        visibleMetrics.sessions ? maxSessions : 0,
                        visibleMetrics.pageviews ? maxPageviews : 0,
                        visibleMetrics.users ? maxUsers : 0,
                        1
                    );

                    const chartWidth = 900;
                    const chartHeight = 200;
                    const padding = { top: 20, right: 60, bottom: 20, left: 10 };
                    const innerWidth = chartWidth - padding.left - padding.right;
                    const innerHeight = chartHeight - padding.top - padding.bottom;

                    const getX = (i) => padding.left + (i / Math.max(data.length - 1, 1)) * innerWidth;
                    const getY = (val) => chartHeight - padding.bottom - ((val || 0) / maxValue) * innerHeight;

                    // Smoothing logic (Catmull-Rom spline)
                    const line = (pointA, pointB) => {
                        const lengthX = pointB[0] - pointA[0];
                        const lengthY = pointB[1] - pointA[1];
                        return { length: Math.sqrt(Math.pow(lengthX, 2) + Math.pow(lengthY, 2)), angle: Math.atan2(lengthY, lengthX) };
                    };
                    const controlPoint = (current, previous, next, reverse) => {
                        const p = previous || current;
                        const n = next || current;
                        const smoothing = 0.15;
                        const o = line(p, n);
                        const angle = o.angle + (reverse ? Math.PI : 0);
                        const length = o.length * smoothing;
                        const x = current[0] + Math.cos(angle) * length;
                        const y = current[1] + Math.sin(angle) * length;
                        return [x, y];
                    };
                    const bezierCommand = (point, i, a) => {
                        const [cpsX, cpsY] = controlPoint(a[i - 1], a[i - 2], point);
                        const [cpeX, cpeY] = controlPoint(point, a[i - 1], a[i + 1], true);
                        return `C ${cpsX},${cpsY} ${cpeX},${cpeY} ${point[0]},${point[1]}`;
                    };
                    const createPath = (key) => {
                        const points = data.map((d, i) => [getX(i), getY(d[key] || 0)]);
                        return points.reduce((acc, point, i, a) =>
                            i === 0 ? `M ${point[0]},${point[1]}` : `${acc} ${bezierCommand(point, i, a)}`
                            , '');
                    };

                    return (
                        <div className="relative">
                            {/* Hover Tooltip */}
                            {hoveredDay && (
                                <div className="absolute z-20 bg-white border border-slate-200 rounded-lg shadow-lg p-3 text-sm animate-in fade-in zoom-in-95 duration-200" style={{ left: Math.min(hoveredDay.x + 10, chartWidth - 200), top: 10 }}>
                                    <p className="font-bold text-slate-800 mb-2 border-b border-slate-100 pb-1">
                                        {new Date(hoveredDay.date + 'T00:00:00').toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })}
                                    </p>
                                    <div className="space-y-1.5 min-w-[150px]">
                                        {visibleMetrics.sessions && (
                                            <div className="flex items-center gap-2 text-xs">
                                                <span className="w-2 h-2 rounded-full bg-blue-500"></span><span className="text-slate-500">Sessions</span>
                                                <span className="font-bold text-slate-700 ml-auto">{(hoveredDay.sessions || 0).toLocaleString()}</span>
                                            </div>
                                        )}
                                        {visibleMetrics.pageviews && (
                                            <div className="flex items-center gap-2 text-xs">
                                                <span className="w-2 h-2 rounded-full bg-green-500"></span><span className="text-slate-500">Pageviews</span>
                                                <span className="font-bold text-slate-700 ml-auto">{(hoveredDay.pageviews || 0).toLocaleString()}</span>
                                            </div>
                                        )}
                                        {visibleMetrics.users && (
                                            <div className="flex items-center gap-2 text-xs">
                                                <span className="w-2 h-2 rounded-full bg-purple-500"></span><span className="text-slate-500">Users</span>
                                                <span className="font-bold text-slate-700 ml-auto">{(hoveredDay.users || 0).toLocaleString()}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-72" onMouseLeave={() => setHoveredDay(null)}>
                                {/* Grid Lines (Horizontal) & Y-Axis Labels (Right Side) */}
                                {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
                                    <g key={i}>
                                        <line x1={padding.left} y1={getY(maxValue * ratio)} x2={chartWidth - padding.right} y2={getY(maxValue * ratio)} stroke="#f1f5f9" strokeWidth="1" />
                                        <text x={chartWidth - padding.right + 10} y={getY(maxValue * ratio) + 4} textAnchor="start" fill="#94a3b8" fontSize="11" fontWeight="500">
                                            {Math.round(maxValue * ratio).toLocaleString()}
                                        </text>
                                    </g>
                                ))}

                                {/* Vertical Column Lines for each data point */}
                                {data.map((_, i) => (
                                    <line key={`v-${i}`} x1={getX(i)} y1={padding.top} x2={getX(i)} y2={chartHeight - padding.bottom} stroke="#f8fafc" strokeWidth="1" />
                                ))}

                                {/* Gradient Defs */}
                                <defs>
                                    <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                                    </linearGradient>
                                    <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                                    </linearGradient>
                                    <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                                    </linearGradient>
                                </defs>

                                {/* Area Fills & Lines (Conditional Rendering) */}
                                {visibleMetrics.sessions && (
                                    <>
                                        <path d={`${createPath('sessions')} L ${getX(data.length - 1)} ${chartHeight - padding.bottom} L ${padding.left} ${chartHeight - padding.bottom} Z`} fill="url(#blueGradient)" />
                                        <path d={createPath('sessions')} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </>
                                )}
                                {visibleMetrics.pageviews && (
                                    <>
                                        <path d={`${createPath('pageviews')} L ${getX(data.length - 1)} ${chartHeight - padding.bottom} L ${padding.left} ${chartHeight - padding.bottom} Z`} fill="url(#greenGradient)" />
                                        <path d={createPath('pageviews')} fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </>
                                )}
                                {visibleMetrics.users && (
                                    <>
                                        <path d={`${createPath('users')} L ${getX(data.length - 1)} ${chartHeight - padding.bottom} L ${padding.left} ${chartHeight - padding.bottom} Z`} fill="url(#purpleGradient)" />
                                        <path d={createPath('users')} fill="none" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </>
                                )}

                                {/* Interactive Hover Areas */}
                                {data.map((d, i) => (
                                    <g key={i}>
                                        <rect
                                            x={getX(i) - (innerWidth / data.length) / 2}
                                            y={padding.top}
                                            width={innerWidth / data.length}
                                            height={innerHeight}
                                            fill="transparent"
                                            className="cursor-pointer hover:fill-slate-50/50"
                                            onMouseEnter={() => setHoveredDay({ ...d, x: getX(i) })}
                                        />

                                        {/* Hover Indicator Line */}
                                        {hoveredDay?.date === d.date && (
                                            <line x1={getX(i)} y1={padding.top} x2={getX(i)} y2={chartHeight - padding.bottom} stroke="#cbd5e1" strokeWidth="1" />
                                        )}

                                        {/* Data points on hover */}
                                        {hoveredDay?.date === d.date && (
                                            <>
                                                {visibleMetrics.sessions && <circle cx={getX(i)} cy={getY(d.sessions || 0)} r="4" fill="#3b82f6" stroke="white" strokeWidth="2" />}
                                                {visibleMetrics.pageviews && <circle cx={getX(i)} cy={getY(d.pageviews || 0)} r="4" fill="#22c55e" stroke="white" strokeWidth="2" />}
                                                {visibleMetrics.users && <circle cx={getX(i)} cy={getY(d.users || 0)} r="4" fill="#a855f7" stroke="white" strokeWidth="2" />}
                                            </>
                                        )}
                                    </g>
                                ))}

                                {/* X-Axis Labels */}
                                {data.map((d, i) => {
                                    const step = Math.max(1, Math.floor(data.length / 8));
                                    if (i % step !== 0 && i !== data.length - 1) return null;
                                    return (
                                        <text key={i} x={getX(i)} y={chartHeight - 10} textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="500">
                                            {d.date?.slice(5) || ''}
                                        </text>
                                    );
                                })}
                            </svg>
                        </div>
                    );
                })()}
            </div>

            {/* Distribution Chart - Vertical Columns */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800">Phân bổ Thứ hạng</h3>
                    <div className="text-right">
                        <p className="text-3xl font-bold text-slate-800">{totalKeywords}</p>
                        <p className="text-xs text-slate-500">Tổng số từ khóa</p>
                    </div>
                </div>

                {/* Vertical Bar Chart */}
                <div className="flex items-end justify-between gap-2 h-48 px-2">
                    {[
                        { label: 'Top 3', value: distribution.top3, color: 'bg-green-600' },
                        { label: 'Top 5', value: distribution.top3 + distribution.top5, color: 'bg-green-500' },
                        { label: 'Top 10', value: kwInTop10, color: 'bg-emerald-500' },
                        { label: 'Top 15', value: kwInTop10 + distribution.top15, color: 'bg-yellow-400' },
                        { label: 'Top 20', value: kwInTop10 + distribution.top15 + distribution.top20, color: 'bg-yellow-600' },
                        { label: 'Top 30', value: kwInTop10 + distribution.top15 + distribution.top20 + distribution.top30, color: 'bg-orange-400' },
                        { label: 'Top 50', value: kwInTop50, color: 'bg-orange-600' },
                        { label: 'Top 100', value: kwInTop50 + distribution.top100, color: 'bg-red-600' },
                    ].map((item, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                            {/* Value Label */}
                            <span className="text-sm font-bold text-slate-700 mb-1">{item.value}</span>

                            {/* Percentage Label */}
                            <span className="text-[10px] font-medium text-slate-400 mb-2">
                                {totalKeywords > 0 ? Math.round((item.value / totalKeywords) * 100) : 0}%
                            </span>

                            {/* Bar Container - Needs Fixed Height Relative to Parent or Flex Basis */}
                            <div className="w-full max-w-[40px] bg-slate-50 rounded-t-lg relative" style={{ height: '120px' }}>
                                <div
                                    className={`absolute bottom-0 left-0 w-full ${item.color} rounded-t-lg transition-all duration-500 hover:opacity-90`}
                                    style={{ height: `${totalKeywords > 0 ? (item.value / totalKeywords) * 100 : 0}%`, minHeight: item.value > 0 ? '4px' : '0' }}
                                >
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10 transition-opacity">
                                        {item.label}: {item.value} ({totalKeywords > 0 ? Math.round((item.value / totalKeywords) * 100) : 0}%)
                                    </div>
                                </div>
                            </div>

                            {/* Axis Label */}
                            <span className="text-[10px] text-slate-400 mt-2 font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Keyword Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800">Danh sách Từ khóa</h3>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="text" placeholder="Tìm kiếm..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm w-64" />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Parent KW</th>
                                <th className="px-4 py-3 font-semibold">Keyword SEO</th>
                                <th className="px-4 py-3 font-semibold">URL Target</th>
                                <th className="px-4 py-3 font-semibold">URL Detected</th>
                                <th className="px-4 py-3 font-semibold text-center">Canibal</th>
                                <th className="px-4 py-3 font-semibold">Content Type</th>
                                <th className="px-4 py-3 font-semibold text-center">Ranking</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredKeywords.length === 0 && (
                                <tr><td colSpan="8" className="p-8 text-center text-slate-400">Chưa có từ khóa nào.</td></tr>
                            )}
                            {filteredKeywords.map(kw => {
                                const isCanibal = kw.urlTarget && kw.urlDetected && kw.urlTarget !== kw.urlDetected;
                                return (
                                    <tr key={kw.id} className="hover:bg-slate-50 group">
                                        <td className="px-4 py-3 text-slate-500 text-xs">{kw.parentKeyword}</td>
                                        <td className="px-4 py-3 font-medium text-slate-800">{kw.keyword}</td>
                                        <td className="px-4 py-3 text-xs text-blue-600 truncate max-w-[150px]" title={kw.urlTarget}>{kw.urlTarget}</td>
                                        <td className="px-4 py-3 text-xs text-slate-500 truncate max-w-[150px]" title={kw.urlDetected}>{kw.urlDetected || '-'}</td>
                                        <td className="px-4 py-3 text-center">
                                            {isCanibal ? (
                                                <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold rounded-full">⚠️ Canibal</span>
                                            ) : kw.urlDetected ? (
                                                <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-bold rounded-full">✓ OK</span>
                                            ) : (
                                                <span className="text-slate-300">-</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-500">{kw.contentType}</td>
                                        <td className="px-4 py-3 text-center">
                                            <button onClick={() => openRankingModal(kw)} className="text-lg font-bold text-slate-800 hover:text-blue-600">{kw.currentRanking || '-'}</button>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            {canEdit && (
                                                <button onClick={() => deleteKeyword(kw.id)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Keyword Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Thêm Từ khóa mới">
                <form onSubmit={handleAddKeyword} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Parent Keyword</label>
                            <input type="text" name="parentKeyword" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" placeholder="VD: SEO Agency" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Keyword SEO <span className="text-red-500">*</span></label>
                            <input type="text" name="keyword" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" placeholder="VD: dịch vụ seo uy tín" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URL Target <span className="text-red-500">*</span></label>
                        <input type="text" name="urlTarget" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" placeholder="https://example.com/dich-vu-seo" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URL Detected (để trống nếu chưa biết)</label>
                        <input type="text" name="urlDetected" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Content Type</label>
                            <select name="contentType" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                                <option value="Blog">Blog</option>
                                <option value="Product">Product Page</option>
                                <option value="Category">Category</option>
                                <option value="Landing">Landing Page</option>
                                <option value="Other">Khác</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Ranking hiện tại</label>
                            <input type="number" name="currentRanking" min="1" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Search Volume</label>
                            <input type="number" name="searchVolume" min="0" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
                        <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Lưu từ khóa</button>
                    </div>
                </form>
            </Modal>

            {/* Bulk Import Modal */}
            <Modal isOpen={isBulkImportOpen} onClose={() => setIsBulkImportOpen(false)} title="Import Keyword từ Excel / CSV">
                <div className="space-y-4">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs text-slate-600">
                        <p className="font-bold mb-1">Hướng dẫn:</p>
                        <p>Copy dữ liệu từ Excel và paste vào ô bên dưới. Định dạng cột (Tab-separated hoặc Comma-separated):</p>
                        <code className="block mt-1 text-[10px] bg-slate-200 p-1 rounded">Parent KW | Keyword | URL Target | URL Detected | Content Type | Ranking | Volume</code>
                    </div>
                    <textarea
                        value={bulkData}
                        onChange={handleBulkTextChange}
                        placeholder="Paste dữ liệu từ Excel vào đây..."
                        className="w-full h-40 border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono"
                    />
                    {bulkPreview.length > 0 && (
                        <div className="border border-slate-200 rounded-lg overflow-hidden max-h-40 overflow-y-auto">
                            <table className="w-full text-xs">
                                <thead className="bg-slate-50 sticky top-0">
                                    <tr>
                                        <th className="p-2 text-left">Parent</th>
                                        <th className="p-2 text-left">Keyword</th>
                                        <th className="p-2 text-left">URL</th>
                                        <th className="p-2 text-center">Rank</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bulkPreview.slice(0, 10).map((row, i) => (
                                        <tr key={i} className="border-t border-slate-100">
                                            <td className="p-2 truncate max-w-[80px]">{row.parentKeyword}</td>
                                            <td className="p-2 font-medium">{row.keyword}</td>
                                            <td className="p-2 truncate max-w-[100px] text-blue-600">{row.urlTarget}</td>
                                            <td className="p-2 text-center">{row.currentRanking || '-'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {bulkPreview.length > 10 && <p className="text-xs text-slate-400 text-center py-2">...và {bulkPreview.length - 10} dòng khác</p>}
                        </div>
                    )}
                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                        <button type="button" onClick={() => setIsBulkImportOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="button" onClick={handleBulkImport} disabled={bulkPreview.length === 0} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium disabled:opacity-50">
                            Import {bulkPreview.length} từ khóa
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Add Traffic Modal - Bulk Import Style */}
            <Modal isOpen={isTrafficModalOpen} onClose={() => setIsTrafficModalOpen(false)} title="Import Dữ liệu Traffic từ Excel">
                <div className="space-y-4">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs text-slate-600">
                        <p className="font-bold mb-1">Hướng dẫn:</p>
                        <p>Copy dữ liệu từ Excel và paste vào ô bên dưới. Định dạng cột:</p>
                        <code className="block mt-1 text-[10px] bg-slate-200 p-1 rounded">Nguồn (Organic) | Ngày (YYYYMMDD) | Sessions | Pageviews | Users</code>
                    </div>
                    <textarea
                        value={trafficBulkData}
                        onChange={handleTrafficBulkTextChange}
                        placeholder="Paste dữ liệu từ Excel vào đây..."
                        className="w-full h-40 border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono"
                    />
                    {trafficBulkPreview.length > 0 && (
                        <div className="border border-slate-200 rounded-lg overflow-hidden max-h-40 overflow-y-auto">
                            <table className="w-full text-xs">
                                <thead className="bg-slate-50 sticky top-0">
                                    <tr>
                                        <th className="p-2 text-left">Ngày</th>
                                        <th className="p-2 text-right">Sessions</th>
                                        <th className="p-2 text-right">Pageviews</th>
                                        <th className="p-2 text-right">Users</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {trafficBulkPreview.slice(0, 10).map((row, i) => (
                                        <tr key={i} className="border-t border-slate-100">
                                            <td className="p-2">{row.date}</td>
                                            <td className="p-2 text-right font-medium">{row.sessions.toLocaleString()}</td>
                                            <td className="p-2 text-right">{row.pageviews.toLocaleString()}</td>
                                            <td className="p-2 text-right">{row.users.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {trafficBulkPreview.length > 10 && <p className="text-xs text-slate-400 text-center py-2">...và {trafficBulkPreview.length - 10} dòng khác</p>}
                        </div>
                    )}
                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                        <button type="button" onClick={() => setIsTrafficModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="button" onClick={handleTrafficBulkImport} disabled={trafficBulkPreview.length === 0} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium disabled:opacity-50">
                            Import {trafficBulkPreview.length} ngày
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Add Ranking Entry Modal */}
            <Modal isOpen={isRankingModalOpen} onClose={() => setIsRankingModalOpen(false)} title={`Cập nhật Ranking: ${selectedKeyword?.keyword}`}>
                <form onSubmit={handleAddRanking} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Ngày</label>
                            <input type="date" name="date" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Vị trí</label>
                            <input type="number" name="position" min="1" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                        </div>
                    </div>
                    {selectedKeyword?.rankingHistory?.length > 0 && (
                        <div className="text-xs text-slate-400">
                            <p className="font-medium mb-1">Lịch sử gần nhất:</p>
                            <ul className="list-disc ml-4">
                                {selectedKeyword.rankingHistory.slice(-5).reverse().map((entry, i) => (
                                    <li key={i}>{entry.date}: Vị trí {entry.position}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
                        <button type="button" onClick={() => setIsRankingModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Lưu</button>
                    </div>
                </form>
            </Modal>
        </div >
    );
};

export default KeywordDashboard;
