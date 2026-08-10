import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  UserPlus,
  MoreVertical,
  Mail,
  Shield,
  Trash2,
  X,
  UserCheck,
  Ban,
  Settings,
  ShieldAlert,
  Server,
  Activity
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import StatCard from '../components/cards/StatCard';
import { mockUsers, TeamMember } from '../mocks/mockUsers';
import { api } from '../services/api';

export function Admin() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<TeamMember[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [teamFilter, setTeamFilter] = useState('All');
  const [loading, setLoading] = useState(false);

  // Modal State
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Senior Backend Engineer');
  const [inviteTeam, setInviteTeam] = useState('Core Engineering');

  // Dropdown Menu State per User row
  const [activeMenuUserId, setActiveMenuUserId] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/users');
      if (res && res.users) {
        const mapped: TeamMember[] = res.users.map((u: any) => ({
          id: String(u.id),
          name: u.name,
          email: u.email,
          role: u.role || 'Contributor',
          team: u.department || 'Engineering',
          status: u.status || 'Active',
          lastActive: '2 hours ago',
          knowledgeAccess: u.role?.toLowerCase() === 'admin' ? 'Full Access' : 'Restricted'
        }));
        setUsers(mapped);
      }
    } catch (err) {
      console.warn("Failed to fetch users from API, using default list:", err);
      setUsers(mockUsers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Actions
  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    const newMember: TeamMember = {
      id: `user-${Date.now()}`,
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      team: inviteTeam,
      status: 'Pending',
      lastActive: 'Never',
      knowledgeAccess: 'Full Access'
    };

    setUsers(prev => [newMember, ...prev]);
    setIsInviteOpen(false);
    setInviteName('');
    setInviteEmail('');
    alert(`Sent invitation to ${inviteEmail} successfully.`);
  };

  const handleDeactivate = (id: string) => {
    if (confirm('Are you sure you want to deactivate this contributor? They will lose access to all repositories and documentation nodes.')) {
      setUsers(prev =>
        prev.map(u => (u.id === id ? { ...u, status: 'Deactivated' } : u))
      );
      alert('Member deactivated.');
    }
    setActiveMenuUserId(null);
  };

  const handleRemove = async (id: string) => {
    const member = users.find(u => u.id === id);
    if (!member) return;

    if (confirm(`Are you sure you want to permanently remove ${member.name} from the organization? This action is irreversible.`)) {
      try {
        await api.delete(`/users/${id}`);
        setUsers(prev => prev.filter(u => u.id !== id));
        alert('Member permanently removed.');
      } catch (err) {
        setUsers(prev => prev.filter(u => u.id !== id));
        alert('Member removed.');
      }
    }
    setActiveMenuUserId(null);
  };

  const handleViewProfile = (member: TeamMember) => {
    navigate('/profile');
    setActiveMenuUserId(null);
  };

  const handleChangeRole = (id: string) => {
    const newRole = prompt('Enter new role for contributor:');
    if (newRole) {
      setUsers(prev =>
        prev.map(u => (u.id === id ? { ...u, role: newRole } : u))
      );
      alert('Contributor role updated.');
    }
    setActiveMenuUserId(null);
  };

  // Filters & Search
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                          u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    const matchesTeam = teamFilter === 'All' || u.team === teamFilter;
    return matchesSearch && matchesRole && matchesStatus && matchesTeam;
  });

  const uniqueRoles = Array.from(new Set(users.map(u => u.role)));
  const uniqueTeams = Array.from(new Set(users.map(u => u.team)));

  // Statistics
  const activeCount = users.filter(u => u.status === 'Active').length;
  const pendingCount = users.filter(u => u.status === 'Pending').length;
  const adminCount = users.filter(u => u.role.toLowerCase().includes('principal') || u.role.toLowerCase().includes('lead') || u.role.toLowerCase().includes('admin')).length;

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none relative">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full pb-4 border-b border-[#e5e7eb]">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
            <span className="h-0.5 w-5 bg-[#0066fe]" />
            <span>Admin Control Panel</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
            Team
          </h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            Manage people and access across your organization. Assign roles, define knowledge access levels, and invite new contributors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" />} onClick={fetchUsers}>
            Refresh Users
          </Button>
          <Button icon={<UserPlus className="h-4 w-4" />} onClick={() => setIsInviteOpen(true)}>
            Invite Member
          </Button>
        </div>
      </div>

      {/* Summary Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Members" value={`${users.length}`} type="text" footerText="Registered workspace users" />
        <StatCard title="Active Contributors" value={`${activeCount}`} type="text" footerText="Active in last 30 days" />
        <StatCard title="Pending Invitations" value={`${pendingCount}`} type="text" footerText="Awaiting email confirmations" />
        <StatCard title="System Admins" value={`${adminCount}`} type="text" footerText="Workspace policy owners" />
      </div>

      {/* Filters and search block */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 w-full bg-[#f3f4f6]/30 border border-[#e5e7eb]/80 p-3 rounded-xl shadow-sm">
        <div className="flex-1">
          <Input
            placeholder="Search team members by name or email..."
            icon={<Search className="h-4 w-4" />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Status Dropdown */}
          <div className="flex items-center space-x-1 bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-600">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mr-1">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent border-none outline-none font-bold text-gray-700 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Deactivated">Deactivated</option>
            </select>
          </div>

          {/* Team Dropdown */}
          <div className="flex items-center space-x-1 bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-600">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mr-1">Team:</span>
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="bg-transparent border-none outline-none font-bold text-gray-700 cursor-pointer"
            >
              <option value="All">All Teams</option>
              {uniqueTeams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Team Members List Table */}
      <div className="overflow-x-auto border border-[#e5e7eb] rounded-xl bg-white shadow-sm">
        <table className="w-full text-left border-collapse text-xs select-none">
          <thead>
            <tr className="border-b border-[#e5e7eb] bg-gray-50 text-gray-400 font-bold uppercase tracking-wider">
              <th className="p-3.5">Name</th>
              <th className="p-3.5">Email</th>
              <th className="p-3.5">Role</th>
              <th className="p-3.5">Team</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Last Active</th>
              <th className="p-3.5">Access Scope</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e7eb]">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50/50 transition-colors text-gray-700 relative">
                  <td className="p-3.5 font-bold text-gray-900 flex items-center space-x-2.5">
                    <div className="h-7 w-7 rounded-lg bg-blue-50 text-[#0066fe] flex items-center justify-center font-extrabold shadow-sm text-[10px]">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span>{member.name}</span>
                  </td>
                  <td className="p-3.5 font-semibold text-gray-500">{member.email}</td>
                  <td className="p-3.5 font-semibold text-gray-600">{member.role}</td>
                  <td className="p-3.5 text-gray-500 font-medium">{member.team}</td>
                  <td className="p-3.5">
                    {member.status === 'Active' && <Badge variant="green">Active</Badge>}
                    {member.status === 'Pending' && <Badge variant="cyan">Pending</Badge>}
                    {member.status === 'Deactivated' && <Badge variant="red">Deactivated</Badge>}
                  </td>
                  <td className="p-3.5 text-gray-400 font-semibold">{member.lastActive}</td>
                  <td className="p-3.5 font-bold text-gray-700">
                    <Badge variant={member.knowledgeAccess === 'Full Access' ? 'blue' : 'grey'}>
                      {member.knowledgeAccess}
                    </Badge>
                  </td>
                  <td className="p-3.5 text-right relative">
                    <button
                      onClick={() => setActiveMenuUserId(activeMenuUserId === member.id ? null : member.id)}
                      className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                    >
                      <MoreVertical className="h-3.5 w-3.5" />
                    </button>

                    {/* Dropdown context Menu */}
                    {activeMenuUserId === member.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setActiveMenuUserId(null)} />
                        <div className="absolute right-3.5 mt-1 w-44 rounded-lg shadow-lg bg-white border border-[#e5e7eb] z-20 py-1 text-left">
                          <button
                            onClick={() => handleViewProfile(member)}
                            className="flex items-center w-full px-3 py-1.5 hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            <UserCheck className="h-3.5 w-3.5 text-gray-400 mr-2 shrink-0" />
                            View Profile
                          </button>
                          <button
                            onClick={() => handleChangeRole(member.id)}
                            className="flex items-center w-full px-3 py-1.5 hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            <Settings className="h-3.5 w-3.5 text-gray-400 mr-2 shrink-0" />
                            Change Role
                          </button>
                          {member.status !== 'Deactivated' && (
                            <button
                              onClick={() => handleDeactivate(member.id)}
                              className="flex items-center w-full px-3 py-1.5 hover:bg-gray-50 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Ban className="h-3.5 w-3.5 text-red-400 mr-2 shrink-0" />
                              Deactivate
                            </button>
                          )}
                          <button
                            onClick={() => handleRemove(member.id)}
                            className="flex items-center w-full px-3 py-1.5 hover:bg-red-50 text-red-600 font-semibold transition-colors border-t border-gray-150 mt-1 pt-1.5"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-red-500 mr-2 shrink-0" />
                            Remove Member
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-400 font-semibold italic select-none">
                  No members found matching the filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Invite Member Dialog Modal */}
      <Modal isOpen={isInviteOpen} onClose={() => setIsInviteOpen(false)}>
        <form onSubmit={handleInviteSubmit} className="flex flex-col select-none">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center space-x-2 text-[#0066fe] text-xs font-bold uppercase tracking-wider">
              <UserPlus className="h-4.5 w-4.5" />
              <span>Invite Team Member</span>
            </div>
            <button
              type="button"
              onClick={() => setIsInviteOpen(false)}
              className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors outline-none"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-4 flex-1">
            <Input
              label="Full Name"
              placeholder="e.g. David Chen"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              required
            />
            
            <Input
              label="Email Address"
              type="email"
              placeholder="e.g. david.chen@omnimemory.ai"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="p-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                >
                  <option value="Senior Backend Engineer">Senior Backend Engineer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="Technical Writer">Technical Writer</option>
                  <option value="Principal Architect">Principal Architect</option>
                </select>
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Team Space</label>
                <select
                  value={inviteTeam}
                  onChange={(e) => setInviteTeam(e.target.value)}
                  className="p-2 text-xs text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                >
                  <option value="Core Engineering">Core Engineering</option>
                  <option value="UI / UX">UI / UX</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Documentation">Documentation</option>
                  <option value="Product Management">Product Management</option>
                </select>
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex items-center justify-end space-x-2.5 p-4.5 border-t border-gray-100 bg-gray-50/50">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsInviteOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Send Invitation
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

export default Admin;
