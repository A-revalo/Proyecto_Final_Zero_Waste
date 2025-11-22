import React, { useState } from 'react';
import {
  User, Mail, Phone, MapPin, Calendar, Edit2, Save, X,
  LogOut, Home, FileText, Bell, MessageSquare, BookOpen,
  Map, Plus, CheckCircle, Clock, AlertCircle, Trash2,
  Users, Building, Truck, Edit, List, UserCheck, Settings
} from 'lucide-react';
import { useEffect } from 'react';
import '../styles/admin.css';

// Función para obtener un valor del localStorage (simulación de carga persistente)
const loadFromLocalStorage = (key, defaultValue) => {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (error) {
        console.error("Error loading state from localStorage", error);
        return defaultValue;
    }
};

// Función para guardar un valor en el localStorage
const saveToLocalStorage = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Error saving state to localStorage", error);
    }
};

const Admin = () => {
    // 1. Estados principales del panel
    const [pestanaActiva, setPestanaActiva] = useState('perfil');
    const [editando, setEditando] = useState(false);
    const [message, setMessage] = useState(null);

    // 2. Datos de ejemplo para el Administrador
    const [administrador, setAdministrador] = useState(loadFromLocalStorage('adminData', {
        nombre: 'Danna',
        apellido: 'Zarta',
        email: 'danna.admin@zerowaste.com',
        telefono: '+57 320 987 6543',
        documento: 'ADM12345',
        localidad: 'Bogotá (Sede Principal)',
        rol: 'Administrador Principal',
        fechaRegistro: '2023-08-01T09:00:00'
    }));

    const [formData, setFormData] = useState(administrador);
    const iniciales = `${administrador.nombre?.[0] || ''}${administrador.apellido?.[0] || ''}`.toUpperCase();

    // 3. Datos simulados para las vistas de Gestión (usando localStorage para persistencia básica)
    const [usuarios, setUsuarios] = useState(loadFromLocalStorage('adminUsuarios', [
        { id: 'U001', nombre: 'Ana Gómez', correo: 'ana.gomez@example.com', estado: 'Activo' },
        { id: 'U002', nombre: 'Carlos Ruiz', correo: 'carlos.ruiz@example.com', estado: 'Inactivo' },
    ]));

    const [empresas, setEmpresas] = useState(loadFromLocalStorage('adminEmpresas', [
        { id: 'E001', nombre: 'EcoVerde S.A.', ciudad: 'Bogotá', tipo: 'Reciclaje', estado: 'Aprobada' },
        { id: 'E002', nombre: 'Planeta Limpio', ciudad: 'Medellín', tipo: 'Transporte', estado: 'Pendiente' },
    ]));

    const [vehiculos, setVehiculos] = useState(loadFromLocalStorage('adminVehiculos', [
        { id: 'V001', placa: 'ABC-123', conductor: 'Juan Pérez', estado: 'Activo' },
        { id: 'V002', placa: 'XYZ-789', conductor: 'María López', estado: 'Mantenimiento' },
    ]));

    // 4. Nuevo estado para CONDUCTORES (Conductor)
    const [conductores, setConductores] = useState(loadFromLocalStorage('adminConductores', [
        { id: 'C001', nombre: 'Juan Pérez', email: 'juan.perez@route.com', telefono: '310-555-1234', vehiculo: 'ABC-123', estado: 'Disponible' },
        { id: 'C002', nombre: 'María López', email: 'maria.lopez@route.com', telefono: '311-444-5678', vehiculo: 'XYZ-789', estado: 'En Ruta' },
    ]));

    // 5. Estados para los nuevos formularios de registro
    const [newConductor, setNewConductor] = useState({ nombre: '', email: '', telefono: '', vehiculoAsignado: '' });
    const [newAdmin, setNewAdmin] = useState({ nombre: '', email: '', telefono: '', rol: '' });

    // Sincronizar estados con localStorage
    useEffect(() => {
        saveToLocalStorage('adminData', administrador);
        saveToLocalStorage('adminUsuarios', usuarios);
        saveToLocalStorage('adminEmpresas', empresas);
        saveToLocalStorage('adminVehiculos', vehiculos);
        saveToLocalStorage('adminConductores', conductores);
    }, [administrador, usuarios, empresas, vehiculos, conductores]);

    // 6. Funciones de Mensajes de Estado (Reemplazo de alert/confirm)
    const showMessage = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage(null), 4000);
    };

    // 7. Funciones de Gestión de Tablas
    const handleEditItem = (tipo, id) => {
        // Sustitución de alert
        console.log(`Editando ${tipo} con ID: ${id}`);
        showMessage(`Abriendo modal de edición para ${tipo} ${id}... (Simulado)`, 'info');
    };

    const handleDeleteItem = (tipo, id) => {
        // Sustitución de window.confirm
        if (confirm(`¿Estás seguro de eliminar el item ${id} de ${tipo}?`)) { // Usando confirm para demo simple
             if (tipo === 'usuarios') setUsuarios(prev => prev.filter(u => u.id !== id));
             else if (tipo === 'empresas') setEmpresas(prev => prev.filter(e => e.id !== id));
             else if (tipo === 'vehiculos') setVehiculos(prev => prev.filter(v => v.id !== id));
             else if (tipo === 'conductores') setConductores(prev => prev.filter(v => v.id !== id));
             showMessage(`Elemento ${id} de ${tipo} eliminado.`, 'info');
        }
    };
    
    // 8. Funciones de Gestión de Perfil de Administrador
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEdit = () => {
        setFormData(administrador);
        setEditando(true);
    };

    const handleSave = () => {
        setAdministrador(formData);
        setEditando(false);
        showMessage('Perfil de administrador guardado exitosamente.', 'success');
    };

    const handleCancel = () => {
        setFormData(administrador);
        setEditando(false);
    };

    // 9. Funciones de Registro Rápido
    const handleConductorChange = (e) => {
        setNewConductor({ ...newConductor, [e.target.name]: e.target.value });
    };

    const handleAdminChange = (e) => {
        setNewAdmin({ ...newAdmin, [e.target.name]: e.target.value });
    };

    const handleAddConductor = (e) => {
        e.preventDefault();
        if (!newConductor.nombre || !newConductor.email || !newConductor.telefono) {
            showMessage('Por favor, complete todos los campos requeridos para el conductor.', 'error');
            return;
        }

        const newId = `C${String(conductores.length + 1).padStart(3, '0')}`;
        const conductor = { ...newConductor, id: newId, estado: 'Disponible', vehiculo: newConductor.vehiculoAsignado || 'N/A' };
        setConductores(prev => [...prev, conductor]);
        setNewConductor({ nombre: '', email: '', telefono: '', vehiculoAsignado: '' });
        showMessage('Conductor agregado exitosamente!', 'success');
    };

    const handleAddAdmin = (e) => {
        e.preventDefault();
        if (!newAdmin.nombre || !newAdmin.email || !newAdmin.telefono || !newAdmin.rol) {
            showMessage('Por favor, complete todos los campos requeridos para el administrador.', 'error');
            return;
        }

        const admin = {
            id: `ADM${Math.floor(Math.random() * 10000)}`,
            nombre: newAdmin.nombre,
            correo: newAdmin.email,
            telefono: newAdmin.telefono,
            rol: newAdmin.rol
        };
        // Simulación: en un entorno real se agregaría a una colección de administradores.
        console.log('Nuevo administrador simulado:', admin);
        setNewAdmin({ nombre: '', email: '', telefono: '', rol: '' });
        showMessage('Administrador agregado exitosamente (Simulado)!', 'success');
    };

    // 10. Renderizado Dinámico de Contenido
    const renderContenido = () => {
        switch (pestanaActiva) {
            case 'perfil':
                // **PERFIL DEL ADMINISTRADOR**
                return (
                    <div className="perfil-card">
                        <div className="perfil-header-container">
                            <div>
                                <h2 className="titulo-seccion">Mi Perfil de Administrador</h2>
                                <p className="subtitulo-seccion">Gestión de datos de cuenta</p>
                            </div>

                            {!editando ? (
                                <button
                                    onClick={handleEdit}
                                    className="btn btn-primary"
                                >
                                    <Edit2 size={18} />
                                    Editar Perfil
                                </button>
                            ) : (
                                <div className="perfil-acciones-container">
                                    <button
                                        onClick={handleSave}
                                        className="btn btn-save"
                                    >
                                        <Save size={18} />
                                        Guardar
                                    </button>
                                    <button
                                        onClick={handleCancel}
                                        className="btn btn-cancel"
                                    >
                                        <X size={18} />
                                        Cancelar
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="perfil-avatar-info">
                            <div className="avatar">
                                <span className="avatar-iniciales">{iniciales}</span>
                            </div>
                            <div>
                                {editando ? (
                                    <div className="nombre-edicion">
                                        <input
                                            type="text"
                                            name="nombre"
                                            value={formData.nombre}
                                            onChange={handleChange}
                                            className="input-editable input-nombre"
                                        />
                                        <input
                                            type="text"
                                            name="apellido"
                                            value={formData.apellido}
                                            onChange={handleChange}
                                            className="input-editable input-nombre"
                                        />
                                    </div>
                                ) : (
                                    <h3 className="perfil-nombre">
                                        {administrador.nombre} {administrador.apellido}
                                    </h3>
                                )}
                                <p className="perfil-rol">{administrador.rol}</p>
                            </div>
                        </div>

                        <div className="perfil-datos-grid">
                            <div className="campo-container">
                                <label className="campo-label">
                                    <Mail size={16} className="icon-campo" />
                                    Correo Electrónico
                                </label>
                                {editando ? (
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="input-editable input-campo"
                                    />
                                ) : (
                                    <p className="campo-valor campo-valor-normal">
                                        {administrador.email}
                                    </p>
                                )}
                            </div>

                            <div className="campo-container">
                                <label className="campo-label">
                                    <Phone size={16} className="icon-campo" />
                                    Teléfono
                                </label>
                                {editando ? (
                                    <input
                                        type="tel"
                                        name="telefono"
                                        value={formData.telefono}
                                        onChange={handleChange}
                                        className="input-editable input-campo"
                                    />
                                ) : (
                                    <p className="campo-valor campo-valor-normal">
                                        {administrador.telefono}
                                    </p>
                                )}
                            </div>

                            <div className="campo-container">
                                <label className="campo-label">
                                    <User size={16} className="icon-campo" />
                                    ID de Administrador
                                </label>
                                <p className="campo-valor campo-valor-noeditable">
                                    {administrador.documento} (No editable)
                                </p>
                            </div>

                            <div className="campo-container">
                                <label className="campo-label">
                                    <MapPin size={16} className="icon-campo" />
                                    Ubicación
                                </label>
                                {editando ? (
                                    <input
                                        type="text"
                                        name="localidad"
                                        value={formData.localidad}
                                        onChange={handleChange}
                                        className="input-editable input-campo"
                                    />
                                ) : (
                                    <p className="campo-valor campo-valor-normal">
                                        {administrador.localidad}
                                    </p>
                                )}
                            </div>

                            <div className="campo-container campo-full-width">
                                <label className="campo-label">
                                    <Calendar size={16} className="icon-campo" />
                                    Miembro desde
                                </label>
                                <p className="campo-valor campo-valor-noeditable">
                                    01 de agosto de 2023
                                </p>
                            </div>
                        </div>

                        {/* Estadísticas de Administrador */}
                        <div className="perfil-stats-grid">
                            <div className="stat-card stat-blue">
                                <Users className="stat-icon" size={32} />
                                <p className="stat-number">{usuarios.length}</p>
                                <p className="stat-label">Usuarios Registrados</p>
                            </div>
                            <div className="stat-card stat-green">
                                <Building className="stat-icon" size={32} />
                                <p className="stat-number">{empresas.filter(e => e.estado === 'Aprobada').length}</p>
                                <p className="stat-label">Empresas Activas</p>
                            </div>
                            <div className="stat-card stat-yellow">
                                <List className="stat-icon" size={32} />
                                <p className="stat-number">{empresas.filter(e => e.estado === 'Pendiente').length}</p>
                                <p className="stat-label">Solicitudes Pendientes</p>
                            </div>
                            <div className="stat-card stat-purple">
                                <UserCheck className="stat-icon" size={32} />
                                <p className="stat-number">{conductores.length}</p>
                                <p className="stat-label">Conductores Registrados</p>
                            </div>
                        </div>
                    </div>
                );

            case 'registroRapido':
                // **NUEVA VISTA: REGISTRO RÁPIDO**
                return (
                    <div className="gestion-card">
                        <h2 className="titulo-seccion">⚡ Registro Rápido de Personal</h2>
                        <p className="subtitulo-seccion">Agrega nuevos administradores y conductores al sistema.</p>

                        {/* Formulario de Conductor */}
                        <div className="form-card">
                            <h3 className="form-title"><Truck size={20} className="mr-2" /> Registrar Nuevo Conductor</h3>
                            <form onSubmit={handleAddConductor}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label htmlFor="conductor-nombre">Nombre Completo</label>
                                        <input
                                            id="conductor-nombre"
                                            type="text"
                                            name="nombre"
                                            value={newConductor.nombre}
                                            onChange={handleConductorChange}
                                            placeholder="Ej: David Londoño"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="conductor-email">Correo Electrónico</label>
                                        <input
                                            id="conductor-email"
                                            type="email"
                                            name="email"
                                            value={newConductor.email}
                                            onChange={handleConductorChange}
                                            placeholder="ejemplo@route.com"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="conductor-telefono">Teléfono</label>
                                        <input
                                            id="conductor-telefono"
                                            type="tel"
                                            name="telefono"
                                            value={newConductor.telefono}
                                            onChange={handleConductorChange}
                                            placeholder="+57 300 123 4567"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="conductor-vehiculo">Vehículo Asignado (Placa)</label>
                                        <input
                                            id="conductor-vehiculo"
                                            type="text"
                                            name="vehiculoAsignado"
                                            value={newConductor.vehiculoAsignado}
                                            onChange={handleConductorChange}
                                            placeholder="Ej: RDT-908 (Opcional)"
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-save mt-4">
                                    <Plus size={18} /> Agregar Conductor
                                </button>
                            </form>
                        </div>

                        {/* Formulario de Administrador */}
                        <div className="form-card">
                            <h3 className="form-title"><Settings size={20} className="mr-2" /> Registrar Nuevo Administrador</h3>
                            <form onSubmit={handleAddAdmin}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label htmlFor="admin-nombre">Nombre Completo</label>
                                        <input
                                            id="admin-nombre"
                                            type="text"
                                            name="nombre"
                                            value={newAdmin.nombre}
                                            onChange={handleAdminChange}
                                            placeholder="Ej: Sofia Herrera"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="admin-email">Correo Electrónico</label>
                                        <input
                                            id="admin-email"
                                            type="email"
                                            name="email"
                                            value={newAdmin.email}
                                            onChange={handleAdminChange}
                                            placeholder="sofia@zerowaste.com"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="admin-telefono">Teléfono</label>
                                        <input
                                            id="admin-telefono"
                                            type="tel"
                                            name="telefono"
                                            value={newAdmin.telefono}
                                            onChange={handleAdminChange}
                                            placeholder="+57 320 987 6543"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="admin-rol">Rol</label>
                                        <select
                                            id="admin-rol"
                                            name="rol"
                                            value={newAdmin.rol}
                                            onChange={handleAdminChange}
                                            required
                                        >
                                            <option value="">Seleccione un rol</option>
                                            <option value="Admin Soporte">Admin Soporte</option>
                                            <option value="Supervisor Logistica">Supervisor Logística</option>
                                            <option value="Admin Contable">Admin Contable</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-save btn-primary mt-4">
                                    <Plus size={18} /> Agregar Administrador
                                </button>
                            </form>
                        </div>
                    </div>
                );

            case 'usuarios':
                // **GESTIÓN DE USUARIOS**
                return (
                    <div className="gestion-card">
                        <h2 className="titulo-seccion">👥 Gestión de Ciudadanos</h2>
                        <p className="subtitulo-seccion">Administra cuentas de ciudadanos y sus estados.</p>
                        <button className="btn btn-add"><Plus size={18} /> Nuevo Ciudadano</button>
                        <table className="requests-table">
                            <thead>
                                <tr>
                                    <th>ID</th><th>Nombre</th><th>Correo</th><th>Estado</th><th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usuarios.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.nombre}</td>
                                        <td>{u.correo}</td>
                                        <td className={u.estado === 'Activo' ? 'status-active' : 'status-inactive'}>{u.estado}</td>
                                        <td>
                                            <button onClick={() => handleEditItem('usuarios', u.id)} className="btn-icon"><Edit size={16} /></button>
                                            <button onClick={() => handleDeleteItem('usuarios', u.id)} className="btn-icon btn-danger"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );

            case 'conductores':
                // **NUEVA VISTA: GESTIÓN DE CONDUCTORES**
                return (
                    <div className="gestion-card">
                        <h2 className="titulo-seccion">👨‍✈️ Gestión de Conductores</h2>
                        <p className="subtitulo-seccion">Controla el personal de ruta asignado a la flota.</p>
                        <button className="btn btn-add" onClick={() => setPestanaActiva('registroRapido')}><Plus size={18} /> Registrar Conductor</button>
                        <table className="requests-table">
                            <thead>
                                <tr>
                                    <th>ID</th><th>Nombre</th><th>Email</th><th>Vehículo</th><th>Estado</th><th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {conductores.map(c => (
                                    <tr key={c.id}>
                                        <td>{c.id}</td>
                                        <td>{c.nombre}</td>
                                        <td>{c.email}</td>
                                        <td>{c.vehiculo}</td>
                                        <td className={c.estado === 'Disponible' ? 'status-active' : 'status-maintenance'}>{c.estado}</td>
                                        <td>
                                            <button onClick={() => handleEditItem('conductores', c.id)} className="btn-icon"><Edit size={16} /></button>
                                            <button onClick={() => handleDeleteItem('conductores', c.id)} className="btn-icon btn-danger"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );

            case 'empresas':
                // **GESTIÓN DE EMPRESAS (Original)**
                return (
                    <div className="gestion-card">
                        <h2 className="titulo-seccion">🏢 Gestión de Empresas</h2>
                        <p className="subtitulo-seccion">Revisa y gestiona las empresas registradas para el servicio.</p>
                        <button className="btn btn-add"><Plus size={18} /> Nueva Empresa</button>
                        <table className="requests-table">
                            <thead>
                                <tr>
                                    <th>ID</th><th>Nombre</th><th>Ciudad</th><th>Tipo</th><th>Estado</th><th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {empresas.map(e => (
                                    <tr key={e.id}>
                                        <td>{e.id}</td>
                                        <td>{e.nombre}</td>
                                        <td>{e.ciudad}</td>
                                        <td>{e.tipo}</td>
                                        <td className={e.estado === 'Aprobada' ? 'status-active' : 'status-pending'}>{e.estado}</td>
                                        <td>
                                            <button onClick={() => handleEditItem('empresas', e.id)} className="btn-icon"><Edit size={16} /></button>
                                            <button onClick={() => handleDeleteItem('empresas', e.id)} className="btn-icon btn-danger"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );

            case 'vehiculos':
                // **GESTIÓN DE VEHÍCULOS (Original)**
                return (
                    <div className="gestion-card">
                        <h2 className="titulo-seccion">🚛 Gestión de Vehículos</h2>
                        <p className="subtitulo-seccion">Controla la flota de recolección y su estado.</p>
                        <button className="btn btn-add"><Plus size={18} /> Nuevo Vehículo</button>
                        <table className="requests-table">
                            <thead>
                                <tr>
                                    <th>ID</th><th>Placa</th><th>Conductor</th><th>Estado</th><th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vehiculos.map(v => (
                                    <tr key={v.id}>
                                        <td>{v.id}</td>
                                        <td>{v.placa}</td>
                                        <td>{v.conductor}</td>
                                        <td className={v.estado === 'Activo' ? 'status-active' : 'status-maintenance'}>{v.estado}</td>
                                        <td>
                                            <button onClick={() => handleEditItem('vehiculos', v.id)} className="btn-icon"><Edit size={16} /></button>
                                            <button onClick={() => handleDeleteItem('vehiculos', v.id)} className="btn-icon btn-danger"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );

            case 'solicitudes':
                // **SOLICITUDES PENDIENTES (Original)**
                return (
                    <div className="gestion-card">
                        <h2 className="titulo-seccion">📝 Solicitudes Pendientes</h2>
                        <p className="subtitulo-seccion">Revisa y aprueba nuevas solicitudes de servicio o registro.</p>
                        <div className="alerta-info">
                            <div className="alerta-content">
                                <Clock className="alerta-icon" size={24} />
                                <div>
                                    <h3 className="alerta-titulo">Tienes {empresas.filter(e => e.estado === 'Pendiente').length} Solicitudes de Registro de Empresa por revisar.</h3>
                                    <p className="alerta-texto">
                                        Prioriza las solicitudes más antiguas.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>

            {/* Mensaje de Estado (Reemplazo de Alert) */}
            {message && (
                <div className={`status-message ${message.type}`}>
                    {message.type === 'success' && <CheckCircle size={20} />}
                    {message.type === 'error' && <AlertCircle size={20} />}
                    {message.type === 'info' && <MessageSquare size={20} />}
                    {message.text}
                </div>
            )}

            <div className="app-container">
                <div className="app-layout">
                    {/* Sidebar */}
                    <aside className="sidebar">
                        <div className="sidebar-content">
                            {/* Logo */}
                            <div className="logo-container">
                                <div className="logo-icon">
                                    <Truck size={24} color="white" /> {/* Reemplazado por un icono de Lucide */}
                                </div>
                                <div>
                                    <h2 className="logo-titulo">Zero Waste</h2>
                                    <p className="logo-subtitulo">Panel **Administrador**</p>
                                </div>
                            </div>

                            {/* Menú - Adaptado a Admin */}
                            <nav className="nav-menu">
                                <button
                                    onClick={() => setPestanaActiva('perfil')}
                                    className={`nav-link ${pestanaActiva === 'perfil' ? 'active' : ''}`}
                                >
                                    <Home size={20} />
                                    Mi Perfil
                                </button>
                                <button
                                    onClick={() => setPestanaActiva('registroRapido')}
                                    className={`nav-link ${pestanaActiva === 'registroRapido' ? 'active' : ''}`}
                                >
                                    <Plus size={20} />
                                    Registro Rápido
                                </button>
                                <button
                                    onClick={() => setPestanaActiva('usuarios')}
                                    className={`nav-link ${pestanaActiva === 'usuarios' ? 'active' : ''}`}
                                >
                                    <Users size={20} />
                                    Gestión de Ciudadanos
                                </button>
                                <button
                                    onClick={() => setPestanaActiva('conductores')}
                                    className={`nav-link ${pestanaActiva === 'conductores' ? 'active' : ''}`}
                                >
                                    <User size={20} />
                                    Gestión de Conductores
                                </button>
                                <button
                                    onClick={() => setPestanaActiva('empresas')}
                                    className={`nav-link ${pestanaActiva === 'empresas' ? 'active' : ''}`}
                                >
                                    <Building size={20} />
                                    Gestión de Empresas
                                </button>
                                <button
                                    onClick={() => setPestanaActiva('vehiculos')}
                                    className={`nav-link ${pestanaActiva === 'vehiculos' ? 'active' : ''}`}
                                >
                                    <Truck size={20} />
                                    Gestión de Vehículos
                                </button>
                                <button
                                    onClick={() => setPestanaActiva('solicitudes')}
                                    className={`nav-link ${pestanaActiva === 'solicitudes' ? 'active' : ''}`}
                                >
                                    <FileText size={20} />
                                    Solicitudes Pendientes
                                    <span className="badge-notificaciones">{empresas.filter(e => e.estado === 'Pendiente').length}</span>
                                </button>
                            </nav>

                            {/* Botón cerrar sesión */}
                            <button
                                className="btn btn-logout"
                                onClick={() => {
                                    // Limpiar datos de sesión y redirigir a la página principal
                                    localStorage.clear();
                                    window.location.href = '/';
                                }}
                            >
                                <LogOut size={20} />
                                Cerrar Sesión
                            </button>
                        </div>
                    </aside>

                    {/* Contenido principal */}
                    <main className="main-content">
                        {/* Header */}
                        <div className="main-header">
                            <h1 className="main-title">
                                ¡Bienvenido, {administrador.nombre}! 👑
                            </h1>
                            <p className="main-subtitle">Panel de control de la plataforma Zero Waste</p>
                        </div>

                        {/* Contenido dinámico */}
                        {renderContenido()}

                        {/* Información adicional (Original) */}
                        <div className="alerta-info">
                            <div className="alerta-content">
                                <AlertCircle className="alerta-icon" size={24} />
                                <div>
                                    <h3 className="alerta-titulo">Administración Central</h3>
                                    <p className="alerta-texto">
                                        Revisa el estado general del sistema y prioriza las tareas en las secciones de gestión para mantener la plataforma funcionando correctamente.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
};

export default Admin;