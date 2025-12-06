import React, { useState } from 'react';
import { Globe, User, FileText, Upload, Info } from 'lucide-react';
import './formulaire.css';

export default function Formulaire() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    departement: '',
    grade: '',
    nomProjet: '',
    typeAccord: '',
    mobilite: '',
    etablissementPartenaire: '',
    pays: '',
    ville: '',
    droiteAnnuel: '',
    nombreExclusion: '',
    zoneLiberteJuridique: '',
    objectifs: '',
    commentaires: ''
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    console.log('File:', file);
    alert('Demande soumise avec succès!');
  };

  return (
    <div className="container">
      <div className="form-wrapper">
        {/* Header */}
        <div className="header">
          <div className="header-content">
            <div>
              <h1 className="title">
                Demande d'Accord International
              </h1>
              <p className="subtitle">
                Formulaire de proposition d'accord/convention avec un établissement d'enseignement supérieur
              </p>
            </div>
            <Globe className="header-icon" />
          </div>
        </div>

        {/* Info Banner */}
        <div className="info-banner">
          <div className="info-content">
            <Info className="info-icon" />
            <div>
              <h3 className="info-title">
                Interlocuteurs dans chacune des directions :
              </h3>
              <p className="info-text">
                Gestion des demandes d'accords internationaux : créez une liste de répertoire de fonctions 
                internationales (SME). Vos rôles est aussi de tenir avec les collaborateurs internationaux à poursuivre le 
                processus à une sécurité efficace et durable conformément.
              </p>
            </div>
          </div>
        </div>

        <div className="form-body">
          {/* Vos informations */}
          <div className="section">
            <div className="section-header">
              <div className="icon-badge blue">
                <User className="icon" />
              </div>
              <h2 className="section-title">Vos informations</h2>
            </div>

            <div className="form-group">
              <div className="input-group">
                <label className="label">Nom</label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Prénom</label>
                <input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">E-mail institutionnel</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@institution.edu.dz"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Département</label>
                <input
                  type="text"
                  name="departement"
                  value={formData.departement}
                  onChange={handleChange}
                  placeholder="Ex. Informatique, Mathématiques, etc."
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Grade</label>
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  className="input select"
                >
                  <option value="">Sélectionnez votre grade</option>
                  <option value="professeur">Professeur</option>
                  <option value="maitre-conference-a">Maître de Conférences A</option>
                  <option value="maitre-conference-b">Maître de Conférences B</option>
                  <option value="maitre-assistant-a">Maître Assistant A</option>
                  <option value="maitre-assistant-b">Maître Assistant B</option>
                  <option value="assistant">Assistant</option>
                </select>
              </div>
            </div>
          </div>

          {/* Caractéristiques du projet */}
          <div className="section">
            <div className="section-header">
              <div className="icon-badge green">
                <FileText className="icon" />
              </div>
              <h2 className="section-title">Caractéristiques du projet</h2>
            </div>

            <div className="form-group">
              <div className="input-group">
                <label className="label">Nom du projet</label>
                <input
                  type="text"
                  name="nomProjet"
                  value={formData.nomProjet}
                  onChange={handleChange}
                  placeholder="Titre succinct du votre projet d'accord"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Type d'accord</label>
                <select
                  name="typeAccord"
                  value={formData.typeAccord}
                  onChange={handleChange}
                  className="input select"
                >
                  <option value="">Sélectionnez le type</option>
                  <option value="collaboration">Accord de collaboration</option>
                  <option value="echange">Accord d'échange</option>
                  <option value="recherche">Accord de recherche</option>
                  <option value="double-diplome">Double diplôme</option>
                  <option value="cotutelle">Cotutelle de thèse</option>
                </select>
              </div>

              <div className="input-group">
                <label className="label">Travaux d'un ou mobilité?</label>
                <select
                  name="mobilite"
                  value={formData.mobilite}
                  onChange={handleChange}
                  className="input select"
                >
                  <option value="">Sélectionnez</option>
                  <option value="travaux">Travaux d'un</option>
                  <option value="mobilite-etudiants">Mobilité étudiants</option>
                  <option value="mobilite-enseignants">Mobilité enseignants</option>
                  <option value="mobilite-mixte">Mobilité mixte</option>
                </select>
              </div>

              <div className="input-group">
                <label className="label">Établissement partenaire</label>
                <input
                  type="text"
                  name="etablissementPartenaire"
                  value={formData.etablissementPartenaire}
                  onChange={handleChange}
                  placeholder="Nom de l'université ou partenaire"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Pays</label>
                <input
                  type="text"
                  name="pays"
                  value={formData.pays}
                  onChange={handleChange}
                  placeholder="Pays de l'Établissement"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Ville</label>
                <input
                  type="text"
                  name="ville"
                  value={formData.ville}
                  onChange={handleChange}
                  placeholder="Ville de l'Établissement"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Droite annuel de l'accord</label>
                <input
                  type="text"
                  name="droiteAnnuel"
                  value={formData.droiteAnnuel}
                  onChange={handleChange}
                  placeholder="Ex. 3 ans, 5 ans..."
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Nombre d'exclusion démocrate les ens</label>
                <input
                  type="text"
                  name="nombreExclusion"
                  value={formData.nombreExclusion}
                  onChange={handleChange}
                  placeholder="Ex. 10"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Zone de liberté juridique</label>
                <input
                  type="text"
                  name="zoneLiberteJuridique"
                  value={formData.zoneLiberteJuridique}
                  onChange={handleChange}
                  placeholder="Ex 1° février"
                  className="input"
                />
              </div>

              <div className="input-group">
                <label className="label">Objectifs du proport du proport</label>
                <textarea
                  name="objectifs"
                  value={formData.objectifs}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Décrivez les objectifs principaux de cet accord international, bénéfices attendus, direction de collaboration, impact sur les étudiants/chercheurs, etc."
                  className="input textarea"
                />
              </div>

              <div className="input-group">
                <label className="label">Commentaires ou informations additionnelles</label>
                <textarea
                  name="commentaires"
                  value={formData.commentaires}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Toutes informations complémentaires pertinentes."
                  className="input textarea"
                />
              </div>
            </div>
          </div>

          {/* Dossier de convention */}
          <div className="section">
            <div className="section-header">
              <div className="icon-badge purple">
                <FileText className="icon" />
              </div>
              <h2 className="section-title">Dossier de convention</h2>
            </div>

            <div className="upload-zone">
              <input
                type="file"
                id="fileUpload"
                onChange={handleFileChange}
                accept=".pdf,.docx"
                className="file-input"
              />
              <label htmlFor="fileUpload" className="upload-label">
                <div className="upload-icon-wrapper">
                  <Upload className="upload-icon" />
                </div>
                <p className="upload-title">
                  Joindre le dossier de convention
                </p>
                <p className="upload-subtitle">
                  Format (PDF, .docx) • Max 5 Mb
                </p>
                {file && (
                  <p className="file-selected">
                    Fichier sélectionné: {file.name}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => document.getElementById('fileUpload').click()}
                  className="browse-button"
                >
                  Parcourir les fichiers
                </button>
              </label>
            </div>
          </div>

          {/* Copyright notice */}
          <div className="copyright">
            <p>Copyright et dispositions</p>
          </div>

          {/* Submit button */}
          <button
            onClick={handleSubmit}
            className="submit-button"
          >
            Soumettre la demande
          </button>

          {/* Contact info */}
          <div className="contact-info">
            <p>
              Vous avez question, contactez le Directeur des Relations Internationales (DRI) •{' '}
              <a href="mailto:dri@exemple.dz" className="contact-link">
                dri@exemple.dz
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}