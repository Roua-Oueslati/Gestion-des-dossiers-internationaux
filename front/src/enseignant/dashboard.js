import "./dashboard.css";
import React, { useState } from 'react';
import { 
  User, 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Bell,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Eye,
  Download
} from 'lucide-react';

export default function TeacherDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Statistiques des dossiers
  const stats = [
    { 
      title: 'En Attente', 
      value: '5', 
      icon: Clock, 
      color: '#f59e0b',
      bgColor: '#fef3c7'
    },
    { 
      title: 'Approuvés', 
      value: '12', 
      icon: CheckCircle, 
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    { 
      title: 'En Cours', 
      value: '3', 
      icon: AlertCircle, 
      color: '#3b82f6',
      bgColor: '#dbeafe'
    },
    { 
      title: 'Refusés', 
      value: '2', 
      icon: XCircle, 
      color: '#ef4444',
      bgColor: '#fee2e2'
    }
  ];

  // Liste des dossiers soumis
  const dossiers = [
    { 
      id: 1, 
      titre: 'Demande de congé scientifique', 
      date: '15/11/2024', 
      statut: 'En Attente',
      type: 'Congé',
      commentaire: 'En attente de validation DRI'
    },
    { 
      id: 2, 
      titre: 'Projet de recherche - IA', 
      date: '10/11/2024', 
      statut: 'Approuvé',
      type: 'Recherche',
      commentaire: 'Validé par le CEVE'
    },
    { 
      id: 3, 
      titre: 'Demande de budget formation', 
      date: '08/11/2024', 
      statut: 'En Cours',
      type: 'Budget',
      commentaire: 'En traitement au CA'
    },
    { 
      id: 4, 
      titre: 'Mission à l\'étranger', 
      date: '05/11/2024', 
      statut: 'Approuvé',
      type: 'Mission',
      commentaire: 'Approuvé par le CEVU'
    },
    { 
      id: 5, 
      titre: 'Demande de matériel informatique', 
      date: '01/11/2024', 
      statut: 'Refusé',
      type: 'Matériel',
      commentaire: 'Budget insuffisant'
    },
    { 
      id: 6, 
      titre: 'Publication article scientifique', 
      date: '28/10/2024', 
      statut: 'En Attente',
      type: 'Publication',
      commentaire: 'Soumis au comité de lecture'
    },
    { 
      id: 7, 
      titre: 'Encadrement thèse doctorat', 
      date: '25/10/2024', 
      statut: 'Approuvé',
      type: 'Encadrement',
      commentaire: 'Validé'
    },
    { 
      id: 8, 
      titre: 'Participation conférence internationale', 
      date: '20/10/2024', 
      statut: 'En Cours',
      type: 'Conférence',
      commentaire: 'En cours de validation'
    }
  ];

  const getStatutStyle = (statut) => {
    switch(statut) {
      case 'En Attente':
        return 'statut-attente';
      case 'Approuvé':
        return 'statut-approuve';
      case 'En Cours':
        return 'statut-encours';
      case 'Refusé':
        return 'statut-refuse';
      default:
        return '';
    }
  };

  const filteredDossiers = dossiers.filter(dossier =>
    dossier.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dossier.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <button className="menu-button" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={24} />
          </button>
          <h1 className="header-title">Tableau de Bord - Enseignant Chercheur</h1>
        </div>
        
        <div className="header-right">
          <button className="notification-button">
            <Bell size={20} />
            <span className="notification-badge">3</span>
          </button>
          <div className="user-info">
            <span className="user-name">Dr. Mohammed Alami</span>
            <button className="logout-button">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Menu</h2>
          <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="sidebar-nav">
          <button className="nav-item active">
            <FileText size={20} />
            <span>Mes Dossiers</span>
          </button>
          <button className="nav-item">
            <User size={20} />
            <span>Mon Profil</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Statistiques */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: stat.bgColor }}>
                <stat.icon size={24} color={stat.color} />
              </div>
              <div className="stat-info">
                <p className="stat-title">{stat.title}</p>
                <h3 className="stat-value">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Actions et Recherche */}
        <div className="actions-bar">
          <a href="/enseignant/formulaire" className="submit-button">
            <Plus size={20} />
            Soumettre une Demande
          </a>
          
          <div className="search-bar">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Rechercher un dossier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Liste des Dossiers */}
        <div className="dossiers-section">
          <h2 className="section-title">Mes Dossiers Soumis</h2>
          
          <div className="dossiers-table">
            <div className="table-header">
              <div className="table-cell">Titre</div>
              <div className="table-cell">Type</div>
              <div className="table-cell">Date</div>
              <div className="table-cell">Statut</div>
              <div className="table-cell">Commentaire</div>
              <div className="table-cell">Actions</div>
            </div>

            {filteredDossiers.map((dossier) => (
              <div key={dossier.id} className="table-row">
                <div className="table-cell">
                  <span className="dossier-titre">{dossier.titre}</span>
                </div>
                <div className="table-cell">
                  <span className="dossier-type">{dossier.type}</span>
                </div>
                <div className="table-cell">{dossier.date}</div>
                <div className="table-cell">
                  <span className={`statut-badge ${getStatutStyle(dossier.statut)}`}>
                    {dossier.statut}
                  </span>
                </div>
                <div className="table-cell">
                  <span className="commentaire">{dossier.commentaire}</span>
                </div>
                <div className="table-cell">
                  <div className="action-buttons">
                    <button className="action-btn view-btn" title="Voir">
                      <Eye size={18} />
                    </button>
                    <button className="action-btn download-btn" title="Télécharger">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}