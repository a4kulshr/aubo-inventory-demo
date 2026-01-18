import { useState, useMemo, useCallback, useEffect } from 'react';
import { Search, Package, AlertTriangle, TrendingDown, ArrowUpCircle, ArrowDownCircle, Clock, Filter, Plus, Minus, History, CheckCircle, XCircle, Edit3, Save, X, ChevronDown, ChevronUp, Box, Cpu, HardDrive, CircuitBoard, BarChart3, Bell, RefreshCw, Download } from 'lucide-react';

const initialInventory = [
  { id: 'ROB-001', name: 'AUBO-i5 Collaborative Robot', category: 'Robots', subcategory: 'Cobot Arms', partNumber: 'AUBO-I5-2024', quantity: 8, minStock: 3, maxStock: 15, location: 'Warehouse A-1', compatibility: 'Universal', unitCost: 25000, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'ROB-002', name: 'AUBO-i10 Collaborative Robot', category: 'Robots', subcategory: 'Cobot Arms', partNumber: 'AUBO-I10-2024', quantity: 5, minStock: 2, maxStock: 10, location: 'Warehouse A-1', compatibility: 'Universal', unitCost: 35000, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'ROB-003', name: 'AUBO-i3 Collaborative Robot', category: 'Robots', subcategory: 'Cobot Arms', partNumber: 'AUBO-I3-2023', quantity: 2, minStock: 2, maxStock: 8, location: 'Warehouse A-2', compatibility: 'Universal', unitCost: 18000, lastUpdated: '2026-01-10', status: 'LOW' },
  { id: 'ROB-004', name: 'AUBO-i7 Collaborative Robot', category: 'Robots', subcategory: 'Cobot Arms', partNumber: 'AUBO-I7-2024', quantity: 0, minStock: 2, maxStock: 6, location: 'Warehouse A-1', compatibility: 'Universal', unitCost: 30000, lastUpdated: '2026-01-08', status: 'OUT' },
  { id: 'CTL-001', name: 'Control Box Gen3 (i5/i7)', category: 'Control Boxes', subcategory: 'Controllers', partNumber: 'CB-G3-I5I7', quantity: 12, minStock: 5, maxStock: 20, location: 'Warehouse B-1', compatibility: 'AUBO-i5, AUBO-i7', unitCost: 4500, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'CTL-002', name: 'Control Box Gen3 (i10)', category: 'Control Boxes', subcategory: 'Controllers', partNumber: 'CB-G3-I10', quantity: 6, minStock: 3, maxStock: 12, location: 'Warehouse B-1', compatibility: 'AUBO-i10', unitCost: 5200, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'CTL-003', name: 'Control Box Gen2 (Legacy)', category: 'Control Boxes', subcategory: 'Controllers', partNumber: 'CB-G2-LEGACY', quantity: 3, minStock: 2, maxStock: 8, location: 'Warehouse B-2', compatibility: 'AUBO-i3 (2020-2022)', unitCost: 3800, lastUpdated: '2026-01-12', status: 'OK' },
  { id: 'CTL-004', name: 'Control Box Gen3 (i3)', category: 'Control Boxes', subcategory: 'Controllers', partNumber: 'CB-G3-I3', quantity: 1, minStock: 3, maxStock: 10, location: 'Warehouse B-1', compatibility: 'AUBO-i3 (2023+)', unitCost: 4000, lastUpdated: '2026-01-11', status: 'LOW' },
  { id: 'MB-001', name: 'Main Controller Board v4.2', category: 'Spare Parts', subcategory: 'Motherboards', partNumber: 'MCB-V42-2024', quantity: 15, minStock: 5, maxStock: 25, location: 'Warehouse C-1', compatibility: 'Gen3 Control Boxes', unitCost: 1200, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'MB-002', name: 'Main Controller Board v3.8', category: 'Spare Parts', subcategory: 'Motherboards', partNumber: 'MCB-V38-2022', quantity: 4, minStock: 3, maxStock: 15, location: 'Warehouse C-1', compatibility: 'Gen2 Control Boxes', unitCost: 980, lastUpdated: '2026-01-13', status: 'OK' },
  { id: 'MB-003', name: 'Safety Controller Board', category: 'Spare Parts', subcategory: 'Motherboards', partNumber: 'SCB-2024', quantity: 8, minStock: 4, maxStock: 16, location: 'Warehouse C-1', compatibility: 'All Gen3 Models', unitCost: 850, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'IO-001', name: 'Digital I/O Board (24-port)', category: 'Spare Parts', subcategory: 'I/O Boards', partNumber: 'DIO-24P-G3', quantity: 20, minStock: 8, maxStock: 40, location: 'Warehouse C-2', compatibility: 'Gen3 Control Boxes', unitCost: 320, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'IO-002', name: 'Analog I/O Board (8-port)', category: 'Spare Parts', subcategory: 'I/O Boards', partNumber: 'AIO-8P-G3', quantity: 12, minStock: 5, maxStock: 25, location: 'Warehouse C-2', compatibility: 'Gen3 Control Boxes', unitCost: 450, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'IO-003', name: 'Digital I/O Board (16-port Legacy)', category: 'Spare Parts', subcategory: 'I/O Boards', partNumber: 'DIO-16P-G2', quantity: 3, minStock: 4, maxStock: 12, location: 'Warehouse C-2', compatibility: 'Gen2 Control Boxes', unitCost: 280, lastUpdated: '2026-01-10', status: 'LOW' },
  { id: 'IO-004', name: 'EtherCAT I/O Module', category: 'Spare Parts', subcategory: 'I/O Boards', partNumber: 'ECAT-IO-2024', quantity: 6, minStock: 3, maxStock: 15, location: 'Warehouse C-2', compatibility: 'All Models', unitCost: 520, lastUpdated: '2026-01-13', status: 'OK' },
  { id: 'IF-001', name: 'Teach Pendant Interface Board', category: 'Spare Parts', subcategory: 'Interface Boards', partNumber: 'TPIB-G3-2024', quantity: 10, minStock: 4, maxStock: 20, location: 'Warehouse C-3', compatibility: 'Gen3 Teach Pendants', unitCost: 280, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'IF-002', name: 'Teach Pendant Interface Board (Legacy)', category: 'Spare Parts', subcategory: 'Interface Boards', partNumber: 'TPIB-G2-2021', quantity: 2, minStock: 2, maxStock: 8, location: 'Warehouse C-3', compatibility: 'Gen2 Teach Pendants', unitCost: 240, lastUpdated: '2026-01-09', status: 'LOW' },
  { id: 'IF-003', name: 'Ethernet Communication Board', category: 'Spare Parts', subcategory: 'Interface Boards', partNumber: 'ECB-1G-2024', quantity: 18, minStock: 6, maxStock: 30, location: 'Warehouse C-3', compatibility: 'All Gen3 Models', unitCost: 180, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'IF-004', name: 'RS485/CAN Interface Board', category: 'Spare Parts', subcategory: 'Interface Boards', partNumber: 'RSCAN-2024', quantity: 0, minStock: 4, maxStock: 16, location: 'Warehouse C-3', compatibility: 'All Models', unitCost: 150, lastUpdated: '2026-01-05', status: 'OUT' },
  { id: 'RAM-001', name: 'Controller RAM Module 8GB DDR4', category: 'Spare Parts', subcategory: 'Memory', partNumber: 'RAM-8G-DDR4', quantity: 25, minStock: 10, maxStock: 50, location: 'Warehouse D-1', compatibility: 'Gen3 Control Boxes', unitCost: 45, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'RAM-002', name: 'Controller RAM Module 4GB DDR3', category: 'Spare Parts', subcategory: 'Memory', partNumber: 'RAM-4G-DDR3', quantity: 8, minStock: 5, maxStock: 20, location: 'Warehouse D-1', compatibility: 'Gen2 Control Boxes', unitCost: 28, lastUpdated: '2026-01-12', status: 'OK' },
  { id: 'RAM-003', name: 'SSD Storage 256GB', category: 'Spare Parts', subcategory: 'Memory', partNumber: 'SSD-256G-2024', quantity: 14, minStock: 6, maxStock: 24, location: 'Warehouse D-1', compatibility: 'All Gen3 Models', unitCost: 65, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'PS-001', name: 'Power Supply Unit 48V/20A', category: 'Spare Parts', subcategory: 'Power Supplies', partNumber: 'PSU-48V20A', quantity: 7, minStock: 4, maxStock: 16, location: 'Warehouse D-2', compatibility: 'i5, i7 Control Boxes', unitCost: 380, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'PS-002', name: 'Power Supply Unit 48V/30A', category: 'Spare Parts', subcategory: 'Power Supplies', partNumber: 'PSU-48V30A', quantity: 5, minStock: 3, maxStock: 12, location: 'Warehouse D-2', compatibility: 'i10 Control Boxes', unitCost: 520, lastUpdated: '2026-01-13', status: 'OK' },
  { id: 'PS-003', name: 'Power Supply Unit 24V/10A', category: 'Spare Parts', subcategory: 'Power Supplies', partNumber: 'PSU-24V10A', quantity: 2, minStock: 4, maxStock: 15, location: 'Warehouse D-2', compatibility: 'Teach Pendants, I/O Modules', unitCost: 120, lastUpdated: '2026-01-08', status: 'LOW' },
  { id: 'CBL-001', name: 'Robot Arm Cable Set (5m)', category: 'Spare Parts', subcategory: 'Cables', partNumber: 'RACS-5M-G3', quantity: 30, minStock: 10, maxStock: 50, location: 'Warehouse E-1', compatibility: 'All Gen3 Robots', unitCost: 180, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'CBL-002', name: 'Teach Pendant Cable (3m)', category: 'Spare Parts', subcategory: 'Cables', partNumber: 'TPC-3M-G3', quantity: 22, minStock: 8, maxStock: 35, location: 'Warehouse E-1', compatibility: 'Gen3 Teach Pendants', unitCost: 85, lastUpdated: '2026-01-14', status: 'OK' },
  { id: 'CBL-003', name: 'Emergency Stop Cable (2m)', category: 'Spare Parts', subcategory: 'Cables', partNumber: 'ESC-2M', quantity: 40, minStock: 15, maxStock: 60, location: 'Warehouse E-1', compatibility: 'Universal', unitCost: 35, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'TP-001', name: 'Teach Pendant Gen3', category: 'Accessories', subcategory: 'Teach Pendants', partNumber: 'TP-G3-2024', quantity: 6, minStock: 3, maxStock: 12, location: 'Warehouse A-3', compatibility: 'All Gen3 Robots', unitCost: 2800, lastUpdated: '2026-01-15', status: 'OK' },
  { id: 'TP-002', name: 'Teach Pendant Gen2 (Refurbished)', category: 'Accessories', subcategory: 'Teach Pendants', partNumber: 'TP-G2-REF', quantity: 1, minStock: 2, maxStock: 6, location: 'Warehouse A-3', compatibility: 'Gen2 Robots', unitCost: 1500, lastUpdated: '2026-01-06', status: 'LOW' },
];

const initialTransactions = [
  { id: 'TXN-001', itemId: 'ROB-001', type: 'RECEIVED', quantity: 3, date: '2026-01-15', user: 'John Smith', project: null, notes: 'Q1 shipment received' },
  { id: 'TXN-002', itemId: 'MB-001', type: 'SHIPPED', quantity: 2, date: '2026-01-14', user: 'Sarah Lee', project: 'PRJ-2024-089', notes: 'Sent to customer site' },
  { id: 'TXN-003', itemId: 'CTL-001', type: 'ALLOCATED', quantity: 1, date: '2026-01-14', user: 'Mike Chen', project: 'PRJ-2024-091', notes: 'Reserved for demo unit' },
  { id: 'TXN-004', itemId: 'IO-001', type: 'RECEIVED', quantity: 10, date: '2026-01-13', user: 'John Smith', project: null, notes: 'Restocking order' },
  { id: 'TXN-005', itemId: 'ROB-004', type: 'SHIPPED', quantity: 2, date: '2026-01-08', user: 'Sarah Lee', project: 'PRJ-2024-085', notes: 'Customer delivery - now out of stock' },
];

export default function AUBOInventorySystem() {
  const [inventory, setInventory] = useState(initialInventory);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [selectedItem, setSelectedItem] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notification, setNotification] = useState(null);

  const stats = useMemo(() => {
    const totalItems = inventory.length;
    const totalValue = inventory.reduce((sum, item) => sum + (item.quantity * item.unitCost), 0);
    const lowStockItems = inventory.filter(item => item.status === 'LOW').length;
    const outOfStockItems = inventory.filter(item => item.status === 'OUT').length;
    return { totalItems, totalValue, lowStockItems, outOfStockItems, alertItems: lowStockItems + outOfStockItems };
  }, [inventory]);

  const categories = useMemo(() => {
    const cats = [...new Set(inventory.map(item => item.category))];
    return ['All', ...cats];
  }, [inventory]);

  const filteredInventory = useMemo(() => {
    const searchLower = searchQuery.toLowerCase();
    let filtered = inventory.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchLower) ||
        item.partNumber.toLowerCase().includes(searchLower) ||
        item.id.toLowerCase().includes(searchLower) ||
        item.compatibility.toLowerCase().includes(searchLower) ||
        item.location.toLowerCase().includes(searchLower) ||
        item.subcategory.toLowerCase().includes(searchLower);
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
    
    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    
    return filtered;
  }, [inventory, searchQuery, categoryFilter, statusFilter, sortConfig]);

  const handleUpdate = useCallback((itemId, updateType, amount, project, notes) => {
    if (!amount || amount <= 0) {
      setNotification({ type: 'error', message: 'Quantity must be greater than 0' });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    setInventory(prev => prev.map(item => {
      if (item.id === itemId) {
        let newQuantity = item.quantity;
        if (updateType === 'RECEIVED') newQuantity += amount;
        else if (updateType === 'SHIPPED' || updateType === 'ALLOCATED') newQuantity -= amount;
        
        let newStatus = 'OK';
        if (newQuantity === 0) newStatus = 'OUT';
        else if (newQuantity <= item.minStock) newStatus = 'LOW';
        
        return { 
          ...item, 
          quantity: Math.max(0, newQuantity), 
          status: newStatus, 
          lastUpdated: new Date().toISOString().split('T')[0] 
        };
      }
      return item;
    }));
    
    const newTransaction = { 
      id: `TXN-${String(transactions.length + 1).padStart(3, '0')}`, 
      itemId, 
      type: updateType, 
      quantity: amount, 
      date: new Date().toISOString().split('T')[0], 
      user: 'Current User', 
      project: project || null, 
      notes: notes || '' 
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setNotification({ type: 'success', message: `Successfully ${updateType.toLowerCase()} ${amount} unit(s)` });
    setTimeout(() => setNotification(null), 3000);
  }, [transactions]);

  const handleSort = (key) => {
    setSortConfig(prev => ({ 
      key, 
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc' 
    }));
  };

  const exportToCSV = useCallback(() => {
    const headers = ['ID', 'Name', 'Part Number', 'Category', 'Subcategory', 'Quantity', 'Min Stock', 'Max Stock', 'Location', 'Compatibility', 'Unit Cost', 'Status', 'Last Updated'];
    const csvRows = [
      headers.join(','),
      ...filteredInventory.map(item => [
        item.id,
        `"${item.name.replace(/"/g, '""')}"`,
        item.partNumber,
        item.category,
        item.subcategory,
        item.quantity,
        item.minStock,
        item.maxStock,
        item.location,
        `"${item.compatibility.replace(/"/g, '""')}"`,
        item.unitCost,
        item.status,
        item.lastUpdated
      ].join(','))
    ];
    
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `aubo-inventory-${new Date().toISOString().split('T')[0]}.csv`;
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setNotification({ type: 'success', message: `Exported ${filteredInventory.length} items to CSV` });
    setTimeout(() => setNotification(null), 3000);
  }, [filteredInventory]);

  const getStatusColor = (status) => {
    if (status === 'OK') return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    if (status === 'LOW') return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    if (status === 'OUT') return 'bg-red-500/20 text-red-400 border-red-500/30';
    return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
  };

  const getStatusIcon = (status) => {
    if (status === 'OK') return <CheckCircle className="w-4 h-4" />;
    if (status === 'LOW') return <AlertTriangle className="w-4 h-4" />;
    if (status === 'OUT') return <XCircle className="w-4 h-4" />;
    return null;
  };

  const getCategoryIcon = (category) => {
    if (category === 'Robots') return <Box className="w-5 h-5" />;
    if (category === 'Control Boxes') return <Cpu className="w-5 h-5" />;
    if (category === 'Spare Parts') return <CircuitBoard className="w-5 h-5" />;
    if (category === 'Accessories') return <HardDrive className="w-5 h-5" />;
    return <Package className="w-5 h-5" />;
  };

  const UpdateModal = ({ item, onClose, onUpdate, setNotification }) => {
    const [updateType, setUpdateType] = useState('RECEIVED');
    const [amount, setAmount] = useState(1);
    const [project, setProject] = useState('');
    const [notes, setNotes] = useState('');

    const handleSubmit = useCallback(() => {
      if (amount <= 0 || !Number.isInteger(amount)) {
        setNotification({ type: 'error', message: 'Please enter a valid quantity greater than 0' });
        setTimeout(() => setNotification(null), 3000);
        return;
      }
      if ((updateType === 'SHIPPED' || updateType === 'ALLOCATED') && amount > item.quantity) {
        setNotification({ type: 'error', message: `Cannot remove more than available quantity (${item.quantity} units)` });
        setTimeout(() => setNotification(null), 3000);
        return;
      }
      onUpdate(item.id, updateType, amount, project, notes);
      onClose();
    }, [item.id, updateType, amount, project, notes, onUpdate, onClose, setNotification, item.quantity]);

    useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          onClose();
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          handleSubmit();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleSubmit, onClose]);

    return (
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 w-full max-w-md shadow-2xl">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-semibold text-white">Update Inventory</h3>
              <p className="text-slate-400 text-sm mt-1">{item.name}</p>
              <p className="text-slate-500 text-xs font-mono">{item.partNumber}</p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="mb-4 p-3 bg-slate-700/50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm">Current Stock</span>
              <span className={`text-lg font-bold ${item.quantity === 0 ? 'text-red-400' : item.quantity <= item.minStock ? 'text-amber-400' : 'text-emerald-400'}`}>
                {item.quantity} units
              </span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-slate-500 text-xs">Min: {item.minStock} | Max: {item.maxStock}</span>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-2">Transaction Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['RECEIVED', 'SHIPPED', 'ALLOCATED'].map(type => (
                  <button 
                    key={type} 
                    onClick={() => setUpdateType(type)} 
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                      updateType === type 
                        ? type === 'RECEIVED' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' 
                          : 'bg-orange-500/20 text-orange-400 border border-orange-500/50' 
                        : 'bg-slate-700 text-slate-400 border border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    {type === 'RECEIVED' && <ArrowDownCircle className="w-4 h-4 inline mr-1" />}
                    {type === 'SHIPPED' && <ArrowUpCircle className="w-4 h-4 inline mr-1" />}
                    {type === 'ALLOCATED' && <Clock className="w-4 h-4 inline mr-1" />}
                    {type.charAt(0) + type.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setAmount(Math.max(1, amount - 1))} 
                  className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 text-white"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input 
                  type="number" 
                  min="1"
                  max={updateType === 'RECEIVED' ? undefined : item.quantity}
                  value={amount} 
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setAmount(Math.max(1, val));
                  }}
                  className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-center text-white text-lg font-semibold focus:border-orange-500 focus:outline-none"
                />
                <button 
                  onClick={() => {
                    const maxAmount = (updateType === 'SHIPPED' || updateType === 'ALLOCATED') ? item.quantity : undefined;
                    setAmount(maxAmount ? Math.min(maxAmount, amount + 1) : amount + 1);
                  }}
                  className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 text-white"
                  disabled={(updateType === 'SHIPPED' || updateType === 'ALLOCATED') && amount >= item.quantity}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              {(updateType === 'SHIPPED' || updateType === 'ALLOCATED') && amount > item.quantity && (
                <p className="text-red-400 text-xs mt-1">Maximum available: {item.quantity} units</p>
              )}
            </div>
            {(updateType === 'SHIPPED' || updateType === 'ALLOCATED') && (
              <div>
                <label className="block text-sm text-slate-300 mb-2">Project ID (Optional)</label>
                <input 
                  type="text" 
                  value={project} 
                  onChange={(e) => setProject(e.target.value)} 
                  placeholder="e.g., PRJ-2024-092" 
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none" 
                />
              </div>
            )}
            <div>
              <label className="block text-sm text-slate-300 mb-2">Notes (Optional)</label>
              <textarea 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)} 
                placeholder="Add any notes about this transaction..." 
                rows={2} 
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none resize-none" 
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button 
                onClick={onClose} 
                className="flex-1 py-3 px-4 bg-slate-700 text-slate-300 rounded-lg font-medium hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit} 
                className="flex-1 py-3 px-4 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Confirm Update
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const HistoryModal = ({ item, onClose }) => {
    const itemTransactions = transactions.filter(t => t.itemId === item.id);

    useEffect(() => {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 w-full max-w-lg shadow-2xl max-h-[80vh] overflow-hidden flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Transaction History</h3>
              <p className="text-slate-400 text-sm mt-1">{item.name}</p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            {itemTransactions.length === 0 ? (
              <div className="text-center py-8 text-slate-500">No transactions recorded</div>
            ) : (
              <div className="space-y-3">
                {itemTransactions.map(txn => (
                  <div key={txn.id} className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        {txn.type === 'RECEIVED' && <ArrowDownCircle className="w-4 h-4 text-emerald-400" />}
                        {txn.type === 'SHIPPED' && <ArrowUpCircle className="w-4 h-4 text-orange-400" />}
                        {txn.type === 'ALLOCATED' && <Clock className="w-4 h-4 text-blue-400" />}
                        <span className={`font-medium ${txn.type === 'RECEIVED' ? 'text-emerald-400' : 'text-orange-400'}`}>
                          {txn.type === 'RECEIVED' ? '+' : '-'}{txn.quantity} units
                        </span>
                      </div>
                      <span className="text-slate-500 text-sm">{txn.date}</span>
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="text-slate-400">By: {txn.user}</span>
                      {txn.project && <span className="text-slate-500 ml-2">• {txn.project}</span>}
                    </div>
                    {txn.notes && <p className="text-slate-500 text-sm mt-1">{txn.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white" style={{ fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {notification && (
        <div 
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
            notification.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
          }`}
        >
          {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
          {notification.message}
        </div>
      )}
      <header className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">AUBO Inventory</h1>
                <p className="text-xs text-slate-400">Automation System</p>
              </div>
            </div>
            <div className="flex gap-1 bg-slate-700/50 p-1 rounded-lg">
              {['dashboard', 'inventory', 'alerts'].map(tab => (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)} 
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all capitalize ${
                    activeTab === tab 
                      ? 'bg-orange-500 text-white shadow-lg' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-600/50'
                  }`}
                >
                  {tab === 'alerts' && stats.alertItems > 0 && (
                    <span className="inline-flex items-center justify-center w-5 h-5 mr-1 text-xs bg-red-500 rounded-full">
                      {stats.alertItems}
                    </span>
                  )}
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Total SKUs</p>
                    <p className="text-2xl font-bold text-white">{stats.totalItems}</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Total Value</p>
                    <p className="text-2xl font-bold text-white">${(stats.totalValue / 1000).toFixed(0)}k</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Low Stock</p>
                    <p className="text-2xl font-bold text-amber-400">{stats.lowStockItems}</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Out of Stock</p>
                    <p className="text-2xl font-bold text-red-400">{stats.outOfStockItems}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
                  <h2 className="font-semibold text-white flex items-center gap-2">
                    <History className="w-5 h-5 text-slate-400" />
                    Recent Activity
                  </h2>
                </div>
                <div className="divide-y divide-slate-700">
                  {transactions.slice(0, 5).map(txn => {
                    const item = inventory.find(i => i.id === txn.itemId);
                    return (
                      <div key={txn.id} className="px-5 py-3 hover:bg-slate-700/30 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {txn.type === 'RECEIVED' && <ArrowDownCircle className="w-5 h-5 text-emerald-400" />}
                            {txn.type === 'SHIPPED' && <ArrowUpCircle className="w-5 h-5 text-orange-400" />}
                            {txn.type === 'ALLOCATED' && <Clock className="w-5 h-5 text-blue-400" />}
                            <div>
                              <p className="text-sm text-white">{item?.name || txn.itemId}</p>
                              <p className="text-xs text-slate-500">{txn.user} • {txn.date}</p>
                            </div>
                          </div>
                          <span className={`text-sm font-medium ${txn.type === 'RECEIVED' ? 'text-emerald-400' : 'text-orange-400'}`}>
                            {txn.type === 'RECEIVED' ? '+' : '-'}{txn.quantity}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between">
                  <h2 className="font-semibold text-white flex items-center gap-2">
                    <Bell className="w-5 h-5 text-slate-400" />
                    Needs Attention
                  </h2>
                  {stats.alertItems > 0 && (
                    <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-medium rounded-full">
                      {stats.alertItems} items
                    </span>
                  )}
                </div>
                <div className="divide-y divide-slate-700">
                  {inventory.filter(i => i.status !== 'OK').slice(0, 5).map(item => (
                    <div key={item.id} className="px-5 py-3 hover:bg-slate-700/30 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            item.status === 'OUT' ? 'bg-red-500/20' : 'bg-amber-500/20'
                          }`}>
                            {item.status === 'OUT' ? <XCircle className="w-4 h-4 text-red-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
                          </div>
                          <div>
                            <p className="text-sm text-white">{item.name}</p>
                            <p className="text-xs text-slate-500">{item.partNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-medium ${item.status === 'OUT' ? 'text-red-400' : 'text-amber-400'}`}>
                            {item.quantity}/{item.minStock} min
                          </p>
                          <button 
                            onClick={() => { setSelectedItem(item); setShowUpdateModal(true); }} 
                            className="text-xs text-orange-400 hover:text-orange-300"
                          >
                            Restock →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {stats.alertItems === 0 && (
                    <div className="px-5 py-8 text-center text-slate-500">
                      <CheckCircle className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                      All inventory levels OK
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'inventory' && (
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search by name, part number, location, or compatibility..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div className="flex gap-3">
                  <div className="relative">
                    <select 
                      value={categoryFilter} 
                      onChange={(e) => setCategoryFilter(e.target.value)} 
                      className="appearance-none pl-4 pr-10 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-orange-500 focus:outline-none cursor-pointer"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <select 
                      value={statusFilter} 
                      onChange={(e) => setStatusFilter(e.target.value)} 
                      className="appearance-none pl-4 pr-10 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-orange-500 focus:outline-none cursor-pointer"
                    >
                      <option value="All">All Status</option>
                      <option value="OK">In Stock</option>
                      <option value="LOW">Low Stock</option>
                      <option value="OUT">Out of Stock</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                  <button
                    onClick={exportToCSV}
                    className="px-4 py-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 rounded-lg font-medium hover:bg-emerald-500/30 transition-colors flex items-center gap-2 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Export CSV
                  </button>
                </div>
              </div>
              <div className="mt-3 text-sm text-slate-500">
                Showing {filteredInventory.length} of {inventory.length} items
              </div>
            </div>
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-800/50">
                      <th className="text-left px-4 py-3">
                        <button onClick={() => handleSort('name')} className="flex items-center gap-1 text-xs font-semibold text-slate-400 uppercase tracking-wide hover:text-white">
                          Item {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                        </button>
                      </th>
                      <th className="text-left px-4 py-3 hidden md:table-cell">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Part #</span>
                      </th>
                      <th className="text-left px-4 py-3 hidden lg:table-cell">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Compatibility</span>
                      </th>
                      <th className="text-center px-4 py-3">
                        <button onClick={() => handleSort('quantity')} className="flex items-center gap-1 text-xs font-semibold text-slate-400 uppercase tracking-wide hover:text-white mx-auto">
                          Qty {sortConfig.key === 'quantity' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                        </button>
                      </th>
                      <th className="text-center px-4 py-3">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Status</span>
                      </th>
                      <th className="text-right px-4 py-3">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50">
                    {filteredInventory.map(item => (
                      <tr key={item.id} className="hover:bg-slate-700/30 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center text-slate-400">
                              {getCategoryIcon(item.category)}
                            </div>
                            <div>
                              <p className="font-medium text-white text-sm">{item.name}</p>
                              <p className="text-xs text-slate-500">{item.category} • {item.location}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <code className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">{item.partNumber}</code>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <p className="text-sm text-slate-400 max-w-[200px] truncate">{item.compatibility}</p>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div>
                            <span className={`text-lg font-bold ${
                              item.quantity === 0 ? 'text-red-400' : item.quantity <= item.minStock ? 'text-amber-400' : 'text-white'
                            }`}>
                              {item.quantity}
                            </span>
                            <p className="text-xs text-slate-500">{item.minStock}-{item.maxStock}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(item.status)}`}>
                            {getStatusIcon(item.status)}
                            {item.status === 'OK' ? 'In Stock' : item.status === 'LOW' ? 'Low' : 'Out'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => { setSelectedItem(item); setShowHistoryModal(true); }} 
                              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" 
                              title="View History"
                            >
                              <History className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => { setSelectedItem(item); setShowUpdateModal(true); }} 
                              className="p-2 text-orange-400 hover:text-orange-300 hover:bg-orange-500/20 rounded-lg transition-colors" 
                              title="Update Stock"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredInventory.length === 0 && (
                <div className="px-4 py-12 text-center text-slate-500">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No items found matching your criteria</p>
                </div>
              )}
            </div>
          </div>
        )}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-amber-400" />
                Inventory Alerts
              </h2>
              {stats.alertItems === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-emerald-400" />
                  <h3 className="text-lg font-medium text-white mb-2">All Clear!</h3>
                  <p className="text-slate-400">All inventory items are above minimum stock levels.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inventory.filter(i => i.status !== 'OK').map(item => (
                    <div 
                      key={item.id} 
                      className={`p-4 rounded-xl border ${
                        item.status === 'OUT' 
                          ? 'bg-red-500/10 border-red-500/30' 
                          : 'bg-amber-500/10 border-amber-500/30'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            item.status === 'OUT' ? 'bg-red-500/20' : 'bg-amber-500/20'
                          }`}>
                            {item.status === 'OUT' ? <XCircle className="w-6 h-6 text-red-400" /> : <AlertTriangle className="w-6 h-6 text-amber-400" />}
                          </div>
                          <div>
                            <h3 className="font-medium text-white">{item.name}</h3>
                            <p className="text-sm text-slate-400">{item.partNumber} • {item.category}</p>
                            <p className="text-xs text-slate-500 mt-1">Location: {item.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 sm:text-right">
                          <div>
                            <p className={`text-2xl font-bold ${item.status === 'OUT' ? 'text-red-400' : 'text-amber-400'}`}>
                              {item.quantity}
                            </p>
                            <p className="text-xs text-slate-500">of {item.minStock} min required</p>
                          </div>
                          <button 
                            onClick={() => { setSelectedItem(item); setShowUpdateModal(true); }} 
                            className="px-4 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center gap-2"
                          >
                            <RefreshCw className="w-4 h-4" />
                            Restock
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      {showUpdateModal && selectedItem && (
        <UpdateModal 
          item={selectedItem} 
          onClose={() => { setShowUpdateModal(false); setSelectedItem(null); }} 
          onUpdate={handleUpdate}
          setNotification={setNotification}
        />
      )}
      {showHistoryModal && selectedItem && (
        <HistoryModal 
          item={selectedItem} 
          onClose={() => { setShowHistoryModal(false); setSelectedItem(null); }} 
        />
      )}
    </div>
  );
}
