/* ==========================================
   CargoWare CRM - Customer Follow-up Module
   ========================================== */

// ==========================================
// Mock Data
// ==========================================
const customersData = {
  1: {
    id: 1,
    name: '上海远洋国际物流有限公司',
    contact: '王建国',
    phone: '021-6888-1234',
    email: 'wangjg@example.com',
    address: '上海市浦东新区陆家嘴环路1000号',
    industry: '国际物流 / 货代',
    status: 'active',
    statusLabel: '跟进中',
    source: '展会介绍',
    created: '2026-03-15',
    sales: '张经理 / 李销售'
  },
  2: {
    id: 2,
    name: '深圳速达供应链管理有限公司',
    contact: '李总监',
    phone: '0755-8866-5678',
    email: 'lidirector@example.com',
    address: '深圳市南山区科技园南路8号',
    industry: '供应链管理',
    status: 'active',
    statusLabel: '跟进中',
    source: '线上推广',
    created: '2026-04-20',
    sales: '张经理'
  },
  3: {
    id: 3,
    name: '宁波海联货运代理有限公司',
    contact: '陈经理',
    phone: '0574-8788-9012',
    email: 'chenm@example.com',
    address: '宁波市鄞州区中山东路500号',
    industry: '货运代理',
    status: 'signed',
    statusLabel: '已签约',
    source: '老客户介绍',
    created: '2025-11-08',
    sales: '李销售'
  },
  4: {
    id: 4,
    name: '广州港通物流有限公司',
    contact: '赵总',
    phone: '020-3888-3456',
    email: 'zhaoz@example.com',
    address: '广州市天河区黄埔大道西100号',
    industry: '港口物流',
    status: 'pending',
    statusLabel: '待开发',
    source: '名单筛选',
    created: '2026-05-10',
    sales: '张经理'
  },
  5: {
    id: 5,
    name: '北京中远货运代理有限公司',
    contact: '孙经理',
    phone: '010-6888-7890',
    email: 'sunm@example.com',
    address: '北京市朝阳区建国门外大街1号',
    industry: '货运代理',
    status: 'active',
    statusLabel: '跟进中',
    source: '展会介绍',
    created: '2026-02-28',
    sales: '张经理 / 李销售'
  }
};

// Mock follow-up records per customer
const mockFollowUps = {
  1: [
    { id: 101, customerId: 1, followType: '上门拜访', contactPerson: '王建国',
      content: '实地拜访客户仓库及办公室，确认新增东南亚航线（新加坡、巴生港）的月度订舱需求约50TEU。客户对运价敏感，已发送阶梯运价方案待回复。约定下次电话跟进确认。',
      followTime: '2026-06-26 16:15', nextFollowTime: '2026-07-03',
      opportunityId: 'OPT-2026-0058', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-26T16:15:00' },
    { id: 102, customerId: 1, followType: '线上会议', contactPerson: '王建国',
      content: '视频会议讨论Q3季度海运订舱计划。客户计划增加东南亚航线货量，需我方提供优惠运价方案。会议中展示了三条航线的运价对比表。',
      followTime: '2026-06-25 14:30', nextFollowTime: '2026-06-30',
      opportunityId: 'OPT-2026-0042', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-25T14:30:00' },
    { id: 103, customerId: 1, followType: '电话沟通', contactPerson: '王建国、李总监',
      content: '电话洽谈美线合约续签事宜。客户要求在现有运价基础上再降5%，我方已内部测算中。下周一前给正式回复。',
      followTime: '2026-06-23 09:30', nextFollowTime: '2026-06-22',
      opportunityId: '', orderId: 'ORD-2026-0923',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-23T09:30:00' },
    { id: 104, customerId: 1, followType: '电话沟通', contactPerson: '王建国',
      content: '确认下一批订舱计划。中东航线（上海→迪拜）每月约30TEU，客户要求提供船期选择。',
      followTime: '2026-06-20 14:00', nextFollowTime: '2026-06-14',
      opportunityId: 'OPT-2026-0035', orderId: 'ORD-2026-0891',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-20T14:00:00' },
    { id: 105, customerId: 1, followType: '微信联系', contactPerson: '王建国',
      content: '微信确认下周拜访时间，客户表示周三下午2点方便。提前准备了东南亚航线运价方案和成功案例。',
      followTime: '2026-06-18 10:00', nextFollowTime: '2026-06-12',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-18T10:00:00' },
    { id: 106, customerId: 1, followType: '上门拜访', contactPerson: '王建国',
      content: '首次拜访客户总部。介绍CargoWare平台能力和服务优势，展示相似规模的物流企业合作案例。客户对智能订舱功能表现出浓厚兴趣。交换了名片并约定后续电话沟通。',
      followTime: '2026-06-10 15:30', nextFollowTime: '2026-06-12',
      opportunityId: '', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-10T15:30:00' },
    { id: 107, customerId: 1, followType: '邮件沟通', contactPerson: '王建国',
      content: '发送公司介绍资料及CargoWare功能演示PPT。邀请客户参加下月的物流行业数字化研讨会。',
      followTime: '2026-06-05 11:00', nextFollowTime: '2026-06-10',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-05T11:00:00' }
  ],
  2: [
    { id: 201, customerId: 2, followType: '电话沟通', contactPerson: '李总监',
      content: '电话确认报价方案。客户对欧洲基本港（汉堡、鹿特丹）运价满意，预计下周签正式合同。',
      followTime: '2026-06-25 10:00', nextFollowTime: '2026-06-28',
      opportunityId: '', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-25T10:00:00' },
    { id: 202, customerId: 2, followType: '线上会议', contactPerson: '李总监',
      content: '线上演示CargoWare智能订舱和运价查询功能。对比了现有供应商和我们的服务差异。客户对线上化操作效率提升表示认可。',
      followTime: '2026-06-20 15:00', nextFollowTime: '2026-06-25',
      opportunityId: '', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-20T15:00:00' },
    { id: 203, customerId: 2, followType: '微信联系', contactPerson: '李总监',
      content: '微信添加好友成功，发送了基础运价表供参考。客户表示需要时间内部讨论。',
      followTime: '2026-06-15 09:00', nextFollowTime: '2026-06-20',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-15T09:00:00' },
    { id: 204, customerId: 2, followType: '电话沟通', contactPerson: '李总监',
      content: '首次电话联系，了解客户基本需求和当前痛点。客户目前使用传统线下订舱方式，效率较低。约了下周线上演示。',
      followTime: '2026-06-10 11:30', nextFollowTime: '2026-06-15',
      opportunityId: '', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-10T11:30:00' }
  ],
  3: [
    { id: 301, customerId: 3, followType: '上门拜访', contactPerson: '陈经理',
      content: '上门拜访客户新办公室，介绍CargoWare系统功能。客户有兴趣试用，已安排下周开通试用账号。',
      followTime: '2026-06-24 15:00', nextFollowTime: '2026-07-01',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-24T15:00:00' },
    { id: 302, customerId: 3, followType: '电话沟通', contactPerson: '陈经理',
      content: '回访签约后使用情况，客户对订舱效率提升表示满意。讨论了后续更多航线合作的可能。',
      followTime: '2026-06-15 10:00', nextFollowTime: '2026-06-24',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-15T10:00:00' }
  ],
  4: [
    { id: 401, customerId: 4, followType: '邮件沟通', contactPerson: '赵总',
      content: '发送东南亚航线运价表及船期安排。附上公司介绍和合作案例，等待客户反馈。',
      followTime: '2026-06-22 11:00', nextFollowTime: '2026-06-25',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-22T11:00:00' },
    { id: 402, customerId: 4, followType: '电话沟通', contactPerson: '赵总',
      content: '初次电话沟通，客户表示目前有稳定合作方，但愿意了解我们的运价和服务作为备选。发送了公司资料。',
      followTime: '2026-06-18 14:00', nextFollowTime: '2026-06-22',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-18T14:00:00' }
  ],
  5: [
    { id: 501, customerId: 5, followType: '线上会议', contactPerson: '孙经理',
      content: '线上演示CargoWare新功能。客户对智能订舱模块和运价对比功能非常感兴趣。讨论了系统对接的技术可行性。',
      followTime: '2026-06-21 16:00', nextFollowTime: '2026-06-28',
      opportunityId: '', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-21T16:00:00' },
    { id: 502, customerId: 5, followType: '电话沟通', contactPerson: '孙经理',
      content: '了解客户业务规模和主要航线需求。客户以华北→欧洲航线为主，年货量约2000TEU。邀约线上演示。',
      followTime: '2026-06-14 10:30', nextFollowTime: '2026-06-21',
      opportunityId: '', orderId: '',
      createdBy: '张经理', isDeleted: false, createdAt: '2026-06-14T10:30:00' },
    { id: 503, customerId: 5, followType: '邮件沟通', contactPerson: '孙经理',
      content: '发送CargoWare产品介绍及华北区域服务能力说明。客户邮箱回复表示有兴趣了解更多。',
      followTime: '2026-06-08 09:00', nextFollowTime: '2026-06-14',
      opportunityId: '', orderId: '',
      createdBy: '李销售', isDeleted: false, createdAt: '2026-06-08T09:00:00' }
  ]
};

// ==========================================
// State
// ==========================================
let currentCustomerId = null;
let currentCustomer = null;
let followUps = [];
let editingRecordId = null;
let deleteTargetId = null;

// Load from localStorage or use mock data
function loadFollowUps(customerId) {
  const key = `crm_followups_${customerId}`;
  const stored = localStorage.getItem(key);
  if (stored) {
    followUps = JSON.parse(stored);
  } else {
    followUps = (mockFollowUps[customerId] || []).map(r => ({ ...r }));
  }
}

function saveFollowUps() {
  const key = `crm_followups_${currentCustomerId}`;
  localStorage.setItem(key, JSON.stringify(followUps));
}

// ==========================================
// Follow-up Type Icon
// ==========================================
function getFollowTypeIcon(type) {
  const map = {
    '电话沟通': '📞',
    '线上会议': '💻',
    '上门拜访': '🏢',
    '邮件沟通': '📧',
    '微信联系': '💬',
    '其他': '📌'
  };
  return map[type] || '📌';
}

// ==========================================
// Initialize Page
// ==========================================
function init() {
  const params = new URLSearchParams(window.location.search);
  currentCustomerId = parseInt(params.get('id')) || 1;
  currentCustomer = customersData[currentCustomerId];

  if (!currentCustomer) {
    currentCustomer = customersData[1];
    currentCustomerId = 1;
  }

  loadFollowUps(currentCustomerId);
  renderCustomerInfo();
  renderTimeline();
  setupTabSwitching();
  setupFilterListeners();
  setupModalListeners();
  setupFollowTypeOptions();
}

// ==========================================
// Render Customer Info
// ==========================================
function renderCustomerInfo() {
  const c = currentCustomer;
  document.getElementById('breadcrumbCustomerName').textContent = c.name;
  document.getElementById('customerName').textContent = c.name;
  document.getElementById('customerContact').textContent = '👤 ' + c.contact;
  document.getElementById('customerPhone').textContent = '📞 ' + c.phone;
  document.getElementById('customerEmail').textContent = '✉ ' + c.email;
  document.getElementById('customerAddress').textContent = '📍 ' + c.address;

  const statusMap = {
    active: '<span class="badge badge-primary">跟进中</span>',
    signed: '<span class="badge badge-success">已签约</span>',
    pending: '<span class="badge badge-warning">待开发</span>',
    lost: '<span class="badge badge-danger">已流失</span>'
  };
  document.getElementById('customerStatusBadge').innerHTML = statusMap[c.status] || '';

  // Basic info tab
  document.getElementById('basic-name').textContent = c.name;
  document.getElementById('basic-phone').textContent = c.phone;
  document.getElementById('basic-email').textContent = c.email;
  document.getElementById('basic-address').textContent = c.address;

  // Modal info
  document.getElementById('modalCustomerName').textContent = c.name;
  document.getElementById('modalCustomerContact').textContent = c.contact;
  document.getElementById('modalCustomerPhone').textContent = c.phone;

  document.getElementById('followCountBadge').textContent =
    `(${followUps.filter(r => !r.isDeleted).length})`;
}

// ==========================================
// Render Timeline
// ==========================================
function renderTimeline(records) {
  const container = document.getElementById('timelineContainer');
  const emptyState = document.getElementById('emptyState');
  const data = records || followUps.filter(r => !r.isDeleted);

  if (data.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  // Sort by followTime descending
  const sorted = [...data].sort((a, b) =>
    new Date(b.followTime) - new Date(a.followTime)
  );

  container.innerHTML = sorted.map(r => `
    <div class="timeline-item" data-record-id="${r.id}">
      <div class="timeline-dot">${getFollowTypeIcon(r.followType)}</div>
      <div class="timeline-card">
        <div class="timeline-card-header">
          <div class="left">
            <span class="follow-type-tag">${getFollowTypeIcon(r.followType)} ${r.followType}</span>
            <span class="time">${r.followTime}</span>
          </div>
          <div class="flex gap-8">
            <button class="btn-link btn-sm" onclick="editRecord(${r.id})">编辑</button>
            <button class="btn-link btn-sm danger" onclick="confirmDelete(${r.id})">删除</button>
          </div>
        </div>
        <div class="timeline-card-body">
          <div class="summary" id="summary-${r.id}">${r.content}</div>
          ${r.content.length > 100 ? `<span class="expand-btn" onclick="toggleExpand(${r.id})">展开全文</span>` : ''}
        </div>
        <div class="timeline-card-footer">
          <div class="left">
            <span>👤 ${r.contactPerson}</span>
            <span>创建人: ${r.createdBy}</span>
            ${r.opportunityId ? `<span>📋 <a href="#">${r.opportunityId}</a></span>` : ''}
            ${r.orderId ? `<span>📦 <a href="#">${r.orderId}</a></span>` : ''}
          </div>
          <div>
            ${r.nextFollowTime ? `<span>⏰ 下次跟进: ${r.nextFollowTime}</span>` : ''}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ==========================================
// Toggle Content Expand
// ==========================================
function toggleExpand(id) {
  const el = document.getElementById('summary-' + id);
  const btn = el.nextElementSibling;
  if (el.classList.contains('expanded')) {
    el.classList.remove('expanded');
    btn.textContent = '展开全文';
  } else {
    el.classList.add('expanded');
    btn.textContent = '收起';
  }
}

// ==========================================
// Tab Switching
// ==========================================
function setupTabSwitching() {
  const tabs = document.querySelectorAll('#tabBar .tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const targetId = tab.dataset.tab;
      document.getElementById(targetId).classList.add('active');

      // Show/hide FAB based on active tab
      const fab = document.getElementById('fabNewFollowUp');
      fab.style.display = targetId === 'tab-followup' ? 'flex' : 'none';
    });
  });

  // FAB click
  document.getElementById('fabNewFollowUp').addEventListener('click', openNewFollowUpModal);
}

// ==========================================
// Timeline Filters
// ==========================================
function setupFilterListeners() {
  ['filterSalesperson', 'filterFollowType', 'filterTimeRange'].forEach(id => {
    document.getElementById(id).addEventListener('change', applyFilters);
  });
}

function applyFilters() {
  const salesperson = document.getElementById('filterSalesperson').value;
  const followType = document.getElementById('filterFollowType').value;
  const timeRange = parseInt(document.getElementById('filterTimeRange').value) || 0;

  let filtered = followUps.filter(r => !r.isDeleted);

  if (salesperson) {
    filtered = filtered.filter(r => r.createdBy === salesperson);
  }
  if (followType) {
    filtered = filtered.filter(r => r.followType === followType);
  }
  if (timeRange > 0) {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - timeRange);
    filtered = filtered.filter(r => new Date(r.followTime) >= cutoff);
  }

  renderTimeline(filtered);
}

// ==========================================
// Follow-up Type Option Cards
// ==========================================
function setupFollowTypeOptions() {
  const options = document.querySelectorAll('.follow-type-option');
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      options.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input[type="radio"]').checked = true;
    });
  });
}

function getSelectedFollowType() {
  const selected = document.querySelector('.follow-type-option.selected');
  return selected ? selected.querySelector('input[type="radio"]').value : '电话沟通';
}

// ==========================================
// Modal: New Follow-up
// ==========================================
function setupModalListeners() {
  document.getElementById('btnNewFollowUp').addEventListener('click', openNewFollowUpModal);
  document.getElementById('btnCancelFollowUp').addEventListener('click', closeFollowUpModal);
  document.getElementById('btnSubmitFollowUp').addEventListener('click', submitFollowUp);

  // Close on overlay click
  document.getElementById('followUpModal').addEventListener('click', function(e) {
    if (e.target === this) closeFollowUpModal();
  });

  // Delete modal
  document.getElementById('btnCancelDelete').addEventListener('click', closeDeleteModal);
  document.getElementById('btnConfirmDelete').addEventListener('click', executeDelete);

  // History trace
  document.getElementById('btnHistoryTrace').addEventListener('click', openHistoryTrace);
  document.getElementById('btnCloseHistory').addEventListener('click', closeHistoryTrace);

  // ESC to close modals
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeFollowUpModal();
      closeDeleteModal();
    }
  });
}

function openNewFollowUpModal() {
  editingRecordId = null;
  document.getElementById('modalTitle').textContent = '录入跟进记录';

  // Reset form
  const now = new Date();
  document.getElementById('followTime').value =
    now.toISOString().slice(0, 16);
  document.getElementById('nextFollowTime').value = '';
  document.getElementById('followContact').value = currentCustomer.contact;
  document.getElementById('followContent').value = '';
  document.getElementById('followOpportunity').value = '';
  document.getElementById('followOrder').value = '';

  // Reset follow type options
  document.querySelectorAll('.follow-type-option').forEach(o => o.classList.remove('selected'));
  const firstOpt = document.querySelector('.follow-type-option[data-type="电话沟通"]');
  if (firstOpt) firstOpt.classList.add('selected');

  document.getElementById('followUpModal').style.display = 'flex';
}

function closeFollowUpModal() {
  document.getElementById('followUpModal').style.display = 'none';
  editingRecordId = null;
}

function submitFollowUp() {
  const followType = getSelectedFollowType();
  const followTime = document.getElementById('followTime').value;
  const nextFollowTime = document.getElementById('nextFollowTime').value;
  const contactPerson = document.getElementById('followContact').value || currentCustomer.contact;
  const content = document.getElementById('followContent').value.trim();
  const opportunityId = document.getElementById('followOpportunity').value;
  const orderId = document.getElementById('followOrder').value;

  // Validation
  if (!content) {
    alert('请输入沟通内容');
    return;
  }

  const followTimeFormatted = followTime ?
    followTime.replace('T', ' ') : new Date().toISOString().slice(0, 16).replace('T', ' ');

  if (editingRecordId) {
    // Edit existing record
    const record = followUps.find(r => r.id === editingRecordId);
    if (record) {
      record.followType = followType;
      record.followTime = followTimeFormatted;
      record.nextFollowTime = nextFollowTime;
      record.contactPerson = contactPerson;
      record.content = content;
      record.opportunityId = opportunityId;
      record.orderId = orderId;
    }
  } else {
    // New record
    const newId = Date.now();
    const newRecord = {
      id: newId,
      customerId: currentCustomerId,
      followType: followType,
      contactPerson: contactPerson,
      content: content,
      followTime: followTimeFormatted,
      nextFollowTime: nextFollowTime,
      opportunityId: opportunityId,
      orderId: orderId,
      createdBy: '张经理',
      isDeleted: false,
      createdAt: new Date().toISOString()
    };
    followUps.unshift(newRecord);
  }

  saveFollowUps();
  closeFollowUpModal();
  renderTimeline();
  document.getElementById('followCountBadge').textContent =
    `(${followUps.filter(r => !r.isDeleted).length})`;
}

// ==========================================
// Edit Record
// ==========================================
function editRecord(id) {
  const record = followUps.find(r => r.id === id);
  if (!record) return;

  editingRecordId = id;
  document.getElementById('modalTitle').textContent = '编辑跟进记录';

  // Set form values
  document.getElementById('followTime').value = record.followTime.replace(' ', 'T');
  document.getElementById('nextFollowTime').value = record.nextFollowTime || '';
  document.getElementById('followContact').value = record.contactPerson || '';
  document.getElementById('followContent').value = record.content || '';
  document.getElementById('followOpportunity').value = record.opportunityId || '';
  document.getElementById('followOrder').value = record.orderId || '';

  // Set follow type
  document.querySelectorAll('.follow-type-option').forEach(o => {
    o.classList.remove('selected');
    if (o.dataset.type === record.followType) o.classList.add('selected');
  });

  document.getElementById('followUpModal').style.display = 'flex';
}

// ==========================================
// Delete Record
// ==========================================
function confirmDelete(id) {
  deleteTargetId = id;
  document.getElementById('deleteConfirmModal').style.display = 'flex';
}

function closeDeleteModal() {
  document.getElementById('deleteConfirmModal').style.display = 'none';
  deleteTargetId = null;
}

function executeDelete() {
  if (!deleteTargetId) return;
  const record = followUps.find(r => r.id === deleteTargetId);
  if (record) {
    record.isDeleted = true;
    saveFollowUps();
  }
  closeDeleteModal();
  renderTimeline();
  document.getElementById('followCountBadge').textContent =
    `(${followUps.filter(r => !r.isDeleted).length})`;
}

// ==========================================
// History Trace (追溯历史记录)
// ==========================================
let historyPage = 1;
const pageSize = 8;

function openHistoryTrace() {
  const section = document.getElementById('historyTraceSection');
  if (section.style.display === 'none') {
    section.style.display = 'block';
    historyPage = 1;
    renderHistoryTable();
  } else {
    closeHistoryTrace();
  }
}

function closeHistoryTrace() {
  document.getElementById('historyTraceSection').style.display = 'none';
}

function renderHistoryTable() {
  const allRecords = followUps.filter(r => !r.isDeleted).sort((a, b) =>
    new Date(b.followTime) - new Date(a.followTime)
  );

  document.getElementById('historyCount').textContent = `共 ${allRecords.length} 条记录`;

  const totalPages = Math.ceil(allRecords.length / pageSize);
  const start = (historyPage - 1) * pageSize;
  const pageRecords = allRecords.slice(start, start + pageSize);

  document.getElementById('historyTableBody').innerHTML = pageRecords.map(r => `
    <tr>
      <td>${r.followTime}</td>
      <td>${getFollowTypeIcon(r.followType)} ${r.followType}</td>
      <td>${r.contactPerson}</td>
      <td style="max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${r.content}</td>
      <td>${r.createdBy}</td>
      <td>${r.nextFollowTime || '-'}</td>
      <td>${[r.opportunityId, r.orderId].filter(Boolean).join(' ') || '-'}</td>
    </tr>
  `).join('');

  document.getElementById('historyPageInfo').textContent =
    `第 ${start + 1}-${Math.min(start + pageSize, allRecords.length)} 条，共 ${allRecords.length} 条记录`;

  // Pagination buttons
  let btnsHtml = '';
  for (let i = 1; i <= totalPages; i++) {
    btnsHtml += `<div class="page-btn ${i === historyPage ? 'active' : ''}"
      onclick="historyPage=${i};renderHistoryTable();">${i}</div>`;
  }
  document.getElementById('historyPageBtns').innerHTML = btnsHtml;
}

// ==========================================
// Navigation
// ==========================================
function goBackToList() {
  window.location.href = 'crm-customer-list.html';
}

// ==========================================
// Boot
// ==========================================
document.addEventListener('DOMContentLoaded', init);
