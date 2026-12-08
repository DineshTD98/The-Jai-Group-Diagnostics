import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardView } from './components/views/DashboardView';
import { CompanyDatabaseView } from './components/views/CompanyDatabaseView';
import { CompanyDetailDrawer } from './components/views/CompanyDetailDrawer';
import { CompanyFormModal } from './components/views/CompanyFormModal';
import { ProjectsView } from './components/views/ProjectsView';
import { ProjectDetailDrawer } from './components/views/ProjectDetailDrawer';
import { ProjectFormModal } from './components/views/ProjectFormModal';
import { ProductDatabaseView } from './components/views/ProductDatabaseView';
import { ProductFormModal } from './components/views/ProductFormModal';
import { AutomatedMappingView } from './components/views/AutomatedMappingView';
import { ProjectTrackerView } from './components/views/ProjectTrackerView';
import { ActivitiesView } from './components/views/ActivitiesView';
import { ActivityFormModal } from './components/views/ActivityFormModal';
import { FollowupsView } from './components/views/FollowupsView';
import { FollowupFormModal } from './components/views/FollowupFormModal';
import { SalesRevenueView } from './components/views/SalesRevenueView';
import { OpportunityFormModal } from './components/views/OpportunityFormModal';
import { ReportsView } from './components/views/ReportsView';
import { DocumentsView } from './components/views/DocumentsView';
import { DocumentFormModal } from './components/views/DocumentFormModal';
import { SettingsView } from './components/views/SettingsView';
import { ConfirmationModal } from './components/common/ConfirmationModal';
import { dbService } from './services/db';

export function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [globalSearch, setGlobalSearch] = useState('');

  // Entities state
  const [companies, setCompanies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [products, setProducts] = useState([]);
  const [activities, setActivities] = useState([]);
  const [followups, setFollowups] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [productInterests, setProductInterests] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [countries, setCountries] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);

  // Mappings state for selected project
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [projectMappings, setProjectMappings] = useState([]);

  // Selected Detail Drawer states
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  // Modal Open & Edit states for all entities
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);

  const [isFollowupModalOpen, setIsFollowupModalOpen] = useState(false);
  const [editingFollowup, setEditingFollowup] = useState(null);

  const [isOpportunityModalOpen, setIsOpportunityModalOpen] = useState(false);
  const [editingOpportunity, setEditingOpportunity] = useState(null);

  const [isDocumentModalOpen, setIsDocumentModalOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);

  // Confirmation Modal state
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: 'Confirm Deletion',
    message: 'Are you sure you want to proceed? This action cannot be undone.',
    itemName: '',
    itemSubtext: '',
    confirmText: 'Delete',
    variant: 'danger',
    onConfirm: () => {},
  });

  const requestConfirmation = ({
    title = 'Confirm Deletion',
    message = 'Are you sure you want to proceed? This action cannot be undone.',
    itemName = '',
    itemSubtext = '',
    confirmText = 'Delete',
    variant = 'danger',
    onConfirm = () => {},
  }) => {
    setConfirmModal({
      isOpen: true,
      title,
      message,
      itemName,
      itemSubtext,
      confirmText,
      variant,
      onConfirm,
    });
  };

  // Toast banner
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Initial load & refresh
  const refreshAllData = useCallback(() => {
    const comps = dbService.getCompanies();
    const prjs = dbService.getProjects();
    const prods = dbService.getProducts();
    const acts = dbService.getActivities();
    const tasks = dbService.getFollowups();
    const opps = dbService.getOpportunities();
    const docs = dbService.getDocuments();
    const cntrs = dbService.getCountries();
    const usrs = dbService.getUsers();
    const interests = dbService.getProductInterests();

    setCompanies(comps);
    setProjects(prjs);
    setProducts(prods);
    setActivities(acts);
    setFollowups(tasks);
    setOpportunities(opps);
    setDocuments(docs);
    setCountries(cntrs);
    setUsers(usrs);
    setProductInterests(interests);

    if (!activeUser && usrs.length > 0) {
      setActiveUser(usrs[0]);
    }

    const defaultPrjId = selectedProjectId || (prjs[0]?.id ?? '');
    setSelectedProjectId(defaultPrjId);

    if (defaultPrjId) {
      const maps = dbService.getProjectMappings(defaultPrjId);
      setProjectMappings(maps);
    }
  }, [selectedProjectId, activeUser]);

  useEffect(() => {
    refreshAllData();
  }, []);

  // Update mappings when selectedProjectId changes
  useEffect(() => {
    if (selectedProjectId) {
      const maps = dbService.getProjectMappings(selectedProjectId);
      setProjectMappings(maps);
    }
  }, [selectedProjectId]);

  // Dashboard Metrics
  const metrics = dbService.getDashboardMetrics();

  // Pending Tasks count
  const pendingTasksCount = followups.filter(f => f.status === 'Pending').length;
  const overdueTasksCount = followups.filter(f => f.status !== 'Completed' && f.due_date < new Date().toISOString().split('T')[0]).length;

  // =========================================================================
  // HANDLERS FOR COMPANIES
  // =========================================================================
  const handleSaveCompany = (data) => {
    if (editingCompany) {
      dbService.updateCompany(editingCompany.id, data);
      showToast(`Company '${data.name}' updated successfully`);
    } else {
      dbService.addCompany(data);
      showToast(`Company '${data.name}' added to Master Database`);
    }
    setEditingCompany(null);
    refreshAllData();
  };

  const handleRequestDeleteCompany = (company) => {
    requestConfirmation({
      title: 'Delete Diagnostic Company',
      message: `Are you sure you want to permanently delete '${company.name}' from the Master Database? All associated records and relationship history will be removed.`,
      itemName: company.name,
      itemSubtext: `Company ID: ${company.company_id} • Country: ${company.country}`,
      confirmText: 'Delete Company',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteCompany(company.id);
        showToast(`Company '${company.name}' deleted`);
        if (selectedCompany?.id === company.id) setSelectedCompany(null);
        refreshAllData();
      },
    });
  };

  const handleImportCompanies = (importedRows) => {
    let count = 0;
    importedRows.forEach(row => {
      if (row.Name || row['Company Name'] || row.name) {
        dbService.addCompany({
          name: row.Name || row['Company Name'] || row.name,
          country: row.Country || row.country || 'Brazil',
          city: row.City || row.city || 'São Paulo',
          company_type: row.Type || row['Company Type'] || 'Diagnostic Laboratory',
          services: (row.Services || row.services || '').split(';').map(s => s.trim()).filter(Boolean),
          diagnostic_specializations: (row.Specializations || '').split(';').map(s => s.trim()).filter(Boolean),
          ngs_capability: row.NGS === 'Yes' || row.ngs === true,
          genetic_testing_capability: row['Genetic Testing'] === 'Yes' || row.genetic === true,
          oncology_testing_capability: row.Oncology === 'Yes' || row.oncology === true,
          contact_person: row['Contact Person'] || row.contact || '',
          email: row.Email || row.email || '',
          relationship_status: 'Not Contacted',
        });
        count++;
      }
    });
    showToast(`Successfully imported ${count} diagnostic companies!`);
    refreshAllData();
  };

  // =========================================================================
  // HANDLERS FOR PROJECTS
  // =========================================================================
  const handleSaveProject = (data) => {
    if (editingProject) {
      dbService.updateProject(editingProject.id, data);
      showToast(`Project '${data.name}' updated`);
    } else {
      const newPrj = dbService.addProject(data);
      setSelectedProjectId(newPrj.id);
      showToast(`New Project '${data.name}' created`);
    }
    setEditingProject(null);
    refreshAllData();
  };

  const handleRequestDeleteProject = (project) => {
    requestConfirmation({
      title: 'Delete Diagnostic Project',
      message: `Are you sure you want to delete project mandate '${project.name}'? Associated mappings and configuration will be purged.`,
      itemName: project.name,
      itemSubtext: `Project ID: ${project.project_id} • Principal: ${project.principal_company}`,
      confirmText: 'Delete Project',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteProject(project.id);
        showToast(`Project '${project.name}' deleted`);
        if (selectedProject?.id === project.id) setSelectedProject(null);
        refreshAllData();
      },
    });
  };

  // =========================================================================
  // HANDLERS FOR PRODUCTS
  // =========================================================================
  const handleSaveProduct = (data) => {
    if (editingProduct) {
      dbService.updateProduct(editingProduct.id, data);
      showToast(`Diagnostic test '${data.name}' updated`);
    } else {
      dbService.addProduct(data);
      showToast(`Diagnostic test '${data.name}' added to catalog`);
    }
    setEditingProduct(null);
    refreshAllData();
  };

  const handleRequestDeleteProduct = (product) => {
    requestConfirmation({
      title: 'Delete Diagnostic Test',
      message: `Are you sure you want to remove '${product.name}' from the diagnostic test catalog?`,
      itemName: product.name,
      itemSubtext: `Product ID: ${product.product_id} • Methodology: ${product.testing_methodology}`,
      confirmText: 'Delete Test',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteProduct(product.id);
        showToast(`Diagnostic test '${product.name}' removed`);
        refreshAllData();
      },
    });
  };

  // =========================================================================
  // HANDLERS FOR ACTIVITIES
  // =========================================================================
  const handleSaveActivity = (data) => {
    if (editingActivity && editingActivity.id) {
      dbService.updateActivity(editingActivity.id, data);
      showToast('Interaction record updated');
    } else {
      dbService.addActivity(data);
      showToast('Touchpoint logged');
    }
    setEditingActivity(null);
    setIsActivityModalOpen(false);
    refreshAllData();
  };

  const handleRequestDeleteActivity = (activity) => {
    requestConfirmation({
      title: 'Delete Activity Touchpoint',
      message: `Are you sure you want to delete this interaction record?`,
      itemName: `${activity.activity_type} with ${activity.company_name}`,
      itemSubtext: `Date: ${activity.activity_date?.replace('T', ' ')} • Lead: ${activity.responsible_employee}`,
      confirmText: 'Delete Activity',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteActivity(activity.id);
        showToast('Activity record removed');
        refreshAllData();
      },
    });
  };

  // =========================================================================
  // HANDLERS FOR FOLLOW-UPS
  // =========================================================================
  const handleSaveFollowup = (data) => {
    if (editingFollowup && editingFollowup.id) {
      dbService.updateFollowup(editingFollowup.id, data);
      showToast('Action item updated');
    } else {
      dbService.addFollowup(data);
      showToast('Follow-up scheduled');
    }
    setEditingFollowup(null);
    setIsFollowupModalOpen(false);
    refreshAllData();
  };

  const handleRequestDeleteFollowup = (task) => {
    requestConfirmation({
      title: 'Delete Follow-up Task',
      message: `Are you sure you want to delete this action item?`,
      itemName: task.title,
      itemSubtext: `Due: ${task.due_date} • Priority: ${task.priority} • Assigned: ${task.assigned_to}`,
      confirmText: 'Delete Task',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteFollowup(task.id);
        showToast('Action item removed');
        refreshAllData();
      },
    });
  };

  // =========================================================================
  // HANDLERS FOR OPPORTUNITIES
  // =========================================================================
  const handleSaveOpportunity = (data) => {
    if (editingOpportunity && editingOpportunity.id) {
      dbService.updateOpportunity(editingOpportunity.id, data);
      showToast(`Deal '${data.deal_title}' updated`);
    } else {
      dbService.addOpportunity(data);
      showToast(`New deal '${data.deal_title}' added to pipeline`);
    }
    setEditingOpportunity(null);
    setIsOpportunityModalOpen(false);
    refreshAllData();
  };

  const handleRequestDeleteOpportunity = (opp) => {
    requestConfirmation({
      title: 'Delete Commercial Opportunity',
      message: `Are you sure you want to delete deal '${opp.deal_title}' from the revenue pipeline?`,
      itemName: opp.deal_title,
      itemSubtext: `Partner: ${opp.company_name} • Revenue: $${Number(opp.expected_annual_revenue).toLocaleString()} USD`,
      confirmText: 'Delete Deal',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteOpportunity(opp.id);
        showToast('Opportunity removed from pipeline');
        refreshAllData();
      },
    });
  };

  // =========================================================================
  // HANDLERS FOR DOCUMENTS
  // =========================================================================
  const handleSaveDocument = (data) => {
    if (editingDocument && editingDocument.id) {
      dbService.updateDocument(editingDocument.id, data);
      showToast(`Document metadata for '${data.title}' updated`);
    } else {
      dbService.addDocument(data);
      showToast(`Document '${data.title}' uploaded to vault`);
    }
    setEditingDocument(null);
    setIsDocumentModalOpen(false);
    refreshAllData();
  };

  const handleRequestDeleteDocument = (doc) => {
    requestConfirmation({
      title: 'Delete Document',
      message: `Are you sure you want to delete document '${doc.title}' from the vault?`,
      itemName: doc.title,
      itemSubtext: `File: ${doc.file_name} • Category: ${doc.category}`,
      confirmText: 'Delete Document',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteDocument(doc.id);
        showToast('Document record deleted');
        refreshAllData();
      },
    });
  };

  // =========================================================================
  // HANDLERS FOR MAPPINGS & RELATIONSHIPS
  // =========================================================================
  const handleRecalculateMappings = (projectId, customWeights) => {
    const updated = dbService.recalculateProjectMappings(projectId, customWeights);
    setProjectMappings(updated);
    showToast('Match scores recalculated across master database');
  };

  const handleApproveMapping = (mappingId) => {
    dbService.approveMapping(mappingId);
    setProjectMappings(prev => prev.map(m => m.id === mappingId ? { ...m, is_approved: true, is_rejected: false } : m));
    showToast('Laboratory approved for project outreach');
  };

  const handleRejectMapping = (mappingId) => {
    dbService.rejectMapping(mappingId);
    setProjectMappings(prev => prev.map(m => m.id === mappingId ? { ...m, is_rejected: true, is_approved: false } : m));
    showToast('Candidate dismissed');
  };

  const handleUpdateMappingStatus = (mappingId, updates) => {
    dbService.updateMappingStatus(mappingId, updates);
    setProjectMappings(prev => prev.map(m => m.id === mappingId ? { ...m, ...updates } : m));
    showToast('Relationship status updated');
  };

  const handleRequestDeleteMapping = (mapping) => {
    requestConfirmation({
      title: 'Remove Project Relationship',
      message: `Are you sure you want to remove the relationship between '${mapping.company_name}' and project '${mapping.project_name}'?`,
      itemName: mapping.company_name,
      itemSubtext: `Outreach Status: ${mapping.outreach_status} • Match: ${mapping.match_score}%`,
      confirmText: 'Remove Relationship',
      variant: 'danger',
      onConfirm: () => {
        dbService.deleteMapping(mapping.id);
        showToast('Relationship removed from project');
        refreshAllData();
      },
    });
  };

  // Reset database handler
  const handleResetDatabase = () => {
    requestConfirmation({
      title: 'Reset Local Demo Database',
      message: 'Are you sure you want to restore the portal to initial seed state? All locally added companies, touchpoints, and custom weights will be reset.',
      itemName: 'Master LATAM Intelligence Database',
      confirmText: 'Reset to Defaults',
      variant: 'warning',
      onConfirm: () => {
        dbService.resetToDefaults();
        refreshAllData();
        showToast('Database reset to initial LATAM seed state');
      },
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100/60 font-sans">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-semibold border border-slate-700 animate-in fade-in slide-in-from-top duration-200">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Left Navigation Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={(view) => setCurrentView(view)}
        pendingTasksCount={pendingTasksCount}
      />

      {/* Main Application Body */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header
          currentView={currentView}
          onOpenAddCompany={() => {
            setEditingCompany(null);
            setIsCompanyModalOpen(true);
          }}
          onOpenAddProject={() => {
            setEditingProject(null);
            setIsProjectModalOpen(true);
          }}
          activeUser={activeUser || { full_name: 'Dinesh Thangavel', role: 'Administrator', id: 'usr-1' }}
          onUserChange={(user) => {
            setActiveUser(user);
            showToast(`Switched user role to ${user.role} (${user.full_name})`);
          }}
          availableUsers={users}
          globalSearchQuery={globalSearch}
          onGlobalSearchChange={(val) => setGlobalSearch(val)}
          onNotificationClick={() => setCurrentView('followups')}
          overdueTasksCount={overdueTasksCount}
        />

        {/* View Router */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {currentView === 'dashboard' && (
              <DashboardView
                metrics={metrics}
                onNavigate={(view) => setCurrentView(view)}
                projects={projects}
                companies={companies}
                followups={followups}
                opportunities={opportunities}
              />
            )}

            {currentView === 'companies' && (
              <CompanyDatabaseView
                companies={companies}
                countries={countries}
                onOpenAdd={() => {
                  setEditingCompany(null);
                  setIsCompanyModalOpen(true);
                }}
                onOpenEdit={(comp) => {
                  setEditingCompany(comp);
                  setIsCompanyModalOpen(true);
                }}
                onDeleteCompany={handleRequestDeleteCompany}
                onSelectCompany={(comp) => setSelectedCompany(comp)}
                onImportCompanies={handleImportCompanies}
              />
            )}

            {currentView === 'projects' && (
              <ProjectsView
                projects={projects}
                onOpenAdd={() => {
                  setEditingProject(null);
                  setIsProjectModalOpen(true);
                }}
                onOpenEdit={(prj) => {
                  setEditingProject(prj);
                  setIsProjectModalOpen(true);
                }}
                onDeleteProject={handleRequestDeleteProject}
                onSelectProject={(prj) => setSelectedProject(prj)}
                onLaunchMapping={(prjId) => {
                  setSelectedProjectId(prjId);
                  setCurrentView('mapping');
                }}
                companyProjects={projectMappings}
              />
            )}

            {currentView === 'products' && (
              <ProductDatabaseView
                products={products}
                projects={projects}
                onOpenAdd={() => {
                  setEditingProduct(null);
                  setIsProductModalOpen(true);
                }}
                onOpenEdit={(prod) => {
                  setEditingProduct(prod);
                  setIsProductModalOpen(true);
                }}
                onDeleteProduct={handleRequestDeleteProduct}
                onSelectProduct={(prod) => {}}
              />
            )}

            {currentView === 'mapping' && (
              <AutomatedMappingView
                projects={projects}
                selectedProjectId={selectedProjectId}
                onSelectProject={(pId) => setSelectedProjectId(pId)}
                mappings={projectMappings}
                onRecalculate={handleRecalculateMappings}
                onApprove={handleApproveMapping}
                onReject={handleRejectMapping}
                onUpdateStatus={handleUpdateMappingStatus}
                onSelectCompany={(c) => setSelectedCompany(c)}
                companies={companies}
              />
            )}

            {currentView === 'tracker' && (
              <ProjectTrackerView
                mappings={projectMappings}
                projects={projects}
                companies={companies}
                onUpdateStatus={handleUpdateMappingStatus}
                onDeleteRelationship={handleRequestDeleteMapping}
                onSelectCompany={(c) => setSelectedCompany(c)}
              />
            )}

            {currentView === 'activities' && (
              <ActivitiesView
                activities={activities}
                companies={companies}
                projects={projects}
                onOpenAdd={() => {
                  setEditingActivity(null);
                  setIsActivityModalOpen(true);
                }}
                onOpenEdit={(act) => {
                  setEditingActivity(act);
                  setIsActivityModalOpen(true);
                }}
                onDeleteActivity={handleRequestDeleteActivity}
                onAddActivity={handleSaveActivity}
                onSelectCompany={(c) => setSelectedCompany(c)}
              />
            )}

            {currentView === 'followups' && (
              <FollowupsView
                followups={followups}
                companies={companies}
                projects={projects}
                onToggleStatus={(taskId) => {
                  dbService.toggleFollowupStatus(taskId);
                  refreshAllData();
                }}
                onOpenAdd={() => {
                  setEditingFollowup(null);
                  setIsFollowupModalOpen(true);
                }}
                onOpenEdit={(task) => {
                  setEditingFollowup(task);
                  setIsFollowupModalOpen(true);
                }}
                onDeleteFollowup={handleRequestDeleteFollowup}
                onAddFollowup={handleSaveFollowup}
                onSelectCompany={(c) => setSelectedCompany(c)}
              />
            )}

            {currentView === 'revenue' && (
              <SalesRevenueView
                opportunities={opportunities}
                companies={companies}
                projects={projects}
                products={products}
                onOpenAdd={() => {
                  setEditingOpportunity(null);
                  setIsOpportunityModalOpen(true);
                }}
                onOpenEdit={(opp) => {
                  setEditingOpportunity(opp);
                  setIsOpportunityModalOpen(true);
                }}
                onDeleteOpportunity={handleRequestDeleteOpportunity}
                onAddOpportunity={handleSaveOpportunity}
                onSelectCompany={(c) => setSelectedCompany(c)}
              />
            )}

            {currentView === 'reports' && (
              <ReportsView
                companies={companies}
                projects={projects}
                companyProjects={projectMappings}
                opportunities={opportunities}
              />
            )}

            {currentView === 'documents' && (
              <DocumentsView
                documents={documents}
                companies={companies}
                projects={projects}
                onOpenAdd={() => {
                  setEditingDocument(null);
                  setIsDocumentModalOpen(true);
                }}
                onOpenEdit={(doc) => {
                  setEditingDocument(doc);
                  setIsDocumentModalOpen(true);
                }}
                onDeleteDocument={handleRequestDeleteDocument}
                onAddDocument={handleSaveDocument}
              />
            )}

            {currentView === 'settings' && (
              <SettingsView
                users={users}
                activeUser={activeUser || { role: 'Administrator', full_name: 'Admin' }}
                onUserChange={(u) => setActiveUser(u)}
                onResetDatabase={handleResetDatabase}
              />
            )}
          </div>
        </main>
      </div>

      {/* Slide-over Drawers */}
      <CompanyDetailDrawer
        company={selectedCompany}
        onClose={() => setSelectedCompany(null)}
        onEdit={(comp) => {
          setSelectedCompany(null);
          setEditingCompany(comp);
          setIsCompanyModalOpen(true);
        }}
        onDeleteCompany={handleRequestDeleteCompany}
        activities={activities}
        companyProjects={projectMappings}
        productInterests={productInterests}
        products={products}
        onAddActivity={(companyId) => {
          setSelectedCompany(null);
          setEditingActivity({ company_id: companyId });
          setIsActivityModalOpen(true);
        }}
        onEditActivity={(act) => {
          setSelectedCompany(null);
          setEditingActivity(act);
          setIsActivityModalOpen(true);
        }}
        onDeleteActivity={handleRequestDeleteActivity}
      />

      <ProjectDetailDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEdit={(prj) => {
          setSelectedProject(null);
          setEditingProject(prj);
          setIsProjectModalOpen(true);
        }}
        onDeleteProject={handleRequestDeleteProject}
        onLaunchMapping={(prjId) => {
          setSelectedProject(null);
          setSelectedProjectId(prjId);
          setCurrentView('mapping');
        }}
        companyProjects={projectMappings}
        products={products}
        activities={activities}
        opportunities={opportunities}
        onNavigate={(view) => {
          setSelectedProject(null);
          setCurrentView(view);
        }}
        onEditProduct={(prod) => {
          setSelectedProject(null);
          setEditingProduct(prod);
          setIsProductModalOpen(true);
        }}
        onDeleteProduct={handleRequestDeleteProduct}
        onEditOpportunity={(opp) => {
          setSelectedProject(null);
          setEditingOpportunity(opp);
          setIsOpportunityModalOpen(true);
        }}
        onDeleteOpportunity={handleRequestDeleteOpportunity}
        onDeleteMapping={handleRequestDeleteMapping}
      />

      {/* All Entity Form Modals (Add / Edit) */}
      <CompanyFormModal
        isOpen={isCompanyModalOpen}
        onClose={() => {
          setIsCompanyModalOpen(false);
          setEditingCompany(null);
        }}
        onSubmit={handleSaveCompany}
        initialData={editingCompany}
        countries={countries}
        checkDuplicates={(name, city, country) => dbService.checkDuplicates(name, city, country)}
      />

      <ProjectFormModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSubmit={handleSaveProject}
        initialData={editingProject}
        countries={countries}
      />

      <ProductFormModal
        isOpen={isProductModalOpen}
        onClose={() => {
          setIsProductModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSaveProduct}
        initialData={editingProduct}
        projects={projects}
      />

      <ActivityFormModal
        isOpen={isActivityModalOpen}
        onClose={() => {
          setIsActivityModalOpen(false);
          setEditingActivity(null);
        }}
        onSubmit={handleSaveActivity}
        initialData={editingActivity}
        companies={companies}
        projects={projects}
      />

      <FollowupFormModal
        isOpen={isFollowupModalOpen}
        onClose={() => {
          setIsFollowupModalOpen(false);
          setEditingFollowup(null);
        }}
        onSubmit={handleSaveFollowup}
        initialData={editingFollowup}
        companies={companies}
        projects={projects}
      />

      <OpportunityFormModal
        isOpen={isOpportunityModalOpen}
        onClose={() => {
          setIsOpportunityModalOpen(false);
          setEditingOpportunity(null);
        }}
        onSubmit={handleSaveOpportunity}
        initialData={editingOpportunity}
        companies={companies}
        projects={projects}
        products={products}
      />

      <DocumentFormModal
        isOpen={isDocumentModalOpen}
        onClose={() => {
          setIsDocumentModalOpen(false);
          setEditingDocument(null);
        }}
        onSubmit={handleSaveDocument}
        initialData={editingDocument}
        companies={companies}
        projects={projects}
      />

      {/* Universal Confirmation Modal */}
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        itemName={confirmModal.itemName}
        itemSubtext={confirmModal.itemSubtext}
        confirmText={confirmModal.confirmText}
        variant={confirmModal.variant}
      />
    </div>
  );
}

export default App;
