import { useState, useEffect, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, CartesianGrid, Legend } from "recharts";
import { Calendar, Clock, Users, Building2, MapPin, Car, Wrench, Shield, MessageSquare, FileText, ChevronRight, ChevronDown, Bell, Search, Menu, X, Check, AlertTriangle, TrendingUp, Briefcase, Settings, LogOut, Home, BarChart3, ClipboardList, Truck, Hotel, Plane, ShoppingBag, Leaf, GraduationCap, HardHat, Factory, Zap, Heart, Package, Star, Award, Plus, Filter, Download, Eye, Edit, Trash2, Phone, Mail, Globe, Lock, Unlock, Wifi, CheckCircle, XCircle, ArrowUp, ArrowDown, ChevronLeft, Smartphone, Key, UserCheck, AlertCircle, History, Map, Tag, DollarSign, Layers, BookOpen, LayoutDashboard, FolderOpen, Save, RefreshCw, Database, FileCheck, Send } from "lucide-react";

/* ═══════════════════════════════════════════════
   THEME, DATA & CONSTANTS
   ═══════════════════════════════════════════════ */
const C = { pri:"#0F2B46", priL:"#1B5E94", priA:"#2D8BD4", acc:"#E85D26", accL:"#F08050", ok:"#0D9668", warn:"#D97706", err:"#DC2626", info:"#2563EB", bg:"#F1F4F9", card:"#FFF", txt:"#111827", txtL:"#6B7280", bdr:"#E5E7EB" };

const SECTOR_MODULES = {
  tallerpro:["Gestión Vehículos Cliente","Diagnóstico OBD-II/EOBD","Catálogo Repuestos","Órdenes de Trabajo","Book Time / Tiempos Oficiales","Procedimientos Técnicos","Base de Datos Averías","Presupuestos Automáticos","Facturación Taller","Control Stock Repuestos","Citas y Agenda Taller","Historial Vehículo","Fotos Antes/Después","Firma Digital Cliente","ITV Control","Neumáticos y Alineación","Climatización y A/C","Electricidad Automotriz","Chapa y Pintura","Mecánica Rápida","Diagnóstico Electrónico","Gestión Garantías","Peritajes","Vehículos Cortesía","Alquiler Temporal","Grúa y Asistencia","Lavado y Limpieza","Gestión Flotas Cliente","Mantenimiento Preventivo","Histórico Reparaciones","Informes Técnicos","Dashboard KPIs Taller","Productividad Operarios","Rentabilidad por Servicio","Marketing SMS/Email","Programa Fidelización","Valoraciones Clientes","Integración DGT","Integración ITV","API Fabricantes","Formación Técnica","Normativa Medioambiental"],
  hotelpro:["Mapa Habitaciones","Gestión Reservas","Check-in Digital","Check-out Express","Gobernanta/Housekeeping","Minibar Control","Room Service","Revenue Management","Guest Experience","Mantenimiento Habitaciones","Limpieza Programada","Objetos Perdidos","Eventos y Salones","Restaurante/Buffet","Spa y Wellness","Piscina/Áreas Comunes","Parking Hotel","Conserjería Digital","Facturación Hotelera","Channel Manager","Booking Engine","PMS Integration","Encuestas Satisfacción","Programa Lealtad","Late Check-out","Early Check-in","Grupos y Agencias","Turoperadores","Yield Management","Overbooking Control","Housekeeping Mobile","Lavandería","Frigobar Automático","Domótica Habitaciones","Llaves Digitales","WiFi Management","Energía por Habitación","Reporting Hotelero"],
  translog:["Rutas Tiempo Real","Tacógrafo Digital","CMR Electrónico","Gestión Flotas","Control Entregas","Gestión Combustible","Planificación Rutas","Cross-docking","Almacén Tránsito","Trazabilidad Paquetes","Proof of Delivery","Gestión Devoluciones","Optimización Carga","ADR Mercancías Peligrosas","Temperatura Controlada","Última Milla","Recogidas","Agrupaciones Envío","Aduanas Export/Import","Documentación Transporte","Mantenimiento Flota","ITV y Permisos","Seguro Mercancías","Incidencias Transporte","GPS Tracking","Geofencing Almacén","Conducción Eficiente","Eco-driving Score","Facturación Transporte","Dashboard Logístico","Costes por Ruta","Productividad Conductor","KPIs Transporte","API Integraciones","Marketplace Cargas"],
  retailpro:["POS Terminal Venta","Catálogo Productos","Gestión Stock","Control Inventario","Pedidos Proveedor","Recepción Mercancía","Etiquetado y Precios","Código Barras/QR","Promociones y Ofertas","Programa Fidelización","Tarjeta Cliente","Devoluciones","Caja y Arqueo","Facturación Electrónica","TPV Integrado","Gestión Multi-Tienda","Escaparatismo","Visual Merchandising","Personal Planta","Turnos Comercio","Atención al Cliente","Valoraciones Producto","E-commerce Sync","Marketplace Integration","Click & Collect","Envíos Online","Dashboard Ventas","Análisis Ventas","ABC Productos","Rotación Stock","Mermas y Pérdidas","Auditoría Tienda"],
  aviation:["Control Vuelos","Handling Rampa","Ground Operations","Turnaround Management","Crew Management","Planificación Tripulación","Fatigue Risk Management","Flight Dispatch","Fuel Management","Catering Aéreo","Limpieza Aeronave","Mantenimiento Aeronave","CAMO Management","Airworthiness","Spare Parts","MEL/CDL Control","Safety Management SMS","Security Compliance","AVSEC","Passenger Handling","Check-in Counter","Gate Management","Boarding Control","Equipaje/Baggage","Lost Luggage","VIP Lounge","Transfer Pax","Irregularidades","Delay Management","ACARS/OOOI","Weight & Balance","Load Planning","Dangerous Goods","AOC Compliance","EASA Compliance","AESA Documentation","Quality Assurance","Training Records","Auditoría SMS","Reporting OACI","Facturación Handling","Dashboard Ops","KPIs Aviación","API AENA","Integration SITA"],
  agrocontrol:["Parcelas y Cultivos","Planificación Siembra","Riego Inteligente","Fertilización","Tratamientos Fitosanitarios","Cuaderno de Campo Digital","Cosecha y Recolección","Trazabilidad Producto","Control Plagas","Meteorología","Sensores IoT Campo","Drones Agrícolas","Maquinaria Agrícola","Combustible Maquinaria","Mantenimiento Equipos","Almacén Agrícola","Clasificación Producto","Envasado y Etiquetado","Certificaciones BIO","GlobalGAP","Residuo Cero","Comercialización","Cooperativa Management","Subvenciones PAC","DUN/SIGPAC","Facturación Agrícola","Jornales y Peones","Convenio Agrario","Riesgos Laborales Campo","PRL Agrícola","Dashboard Agrícola","Rentabilidad Parcela","Costes Producción","Previsión Cosecha","API SIGPAC","Marketplace Agrícola"],
  healthpro:["Gestión Pacientes","Agenda Citas","Historia Clínica","Prescripción Electrónica","Laboratorio","Radiología/PACS","Farmacia Hospitalaria","Quirófano","Urgencias","UCI/UVI","Hospitalización","Enfermería","Rehabilitación","Consultas Externas","Telemedicina","Receta Electrónica","Consentimiento Informado","Protocolos Clínicos","Codificación CIE-10","Facturación Sanitaria","Seguro Médico","Mutuas","Lista Espera","Derivaciones","Interconsultas","Anatomía Patológica","Banco Sangre","Esterilización","Electromedicina","Dietética/Nutrición","Trabajo Social","Documentación Clínica","Archivo Historias","RGPD Sanitario","Investigación Clínica","Ensayos Clínicos","Dashboard Sanitario","KPIs Asistenciales"],
  construction:["Gestión Obras","Planificación Obra","Diagrama Gantt","Presupuesto Obra","Mediciones","Certificaciones","Control Costes Obra","Compras Material","Subcontratas","Maquinaria Obra","Alquiler Maquinaria","Control Hormigón","Topografía","Planos y Documentos","BIM Integration","PRL Construcción","Plan Seguridad","Coordinación Actividades","REA/RERA","Libro Subcontratación","Control Acceso Obra","Partes Diarios","Producción Obra","Control Calidad","Medio Ambiente Obra","Gestión Residuos","Actas Obra","Entrega Obra","Post-Venta","Garantías Obra","Dashboard Obra","Rentabilidad Obra","KPIs Construcción","Facturación Obra"],
  logipro:["Gestión Almacén","Recepción Mercancía","Ubicaciones/Slots","Picking","Packing","Expediciones","Cross-docking","Inventario Cíclico","Código Barras/RFID","Pistolas RF","Gestión Lotes","Caducidades","FIFO/LIFO/FEFO","Devoluciones","Zona Cuarentena","Control Calidad","Preparación Pedidos","Rutas Picking","Wave Planning","Facturación Logística","Costes Almacén","Ocupación Almacén","Productividad Operario","Dashboard Almacén","KPIs Logísticos","API Integraciones","Marketplace","EDI","WMS Mobile"],
  cleanpro:["Planificación Limpieza","Rutas Limpieza","Control Calidad Limpieza","Productos y Químicos","Dosificación","Maquinaria Limpieza","Mantenimiento Equipos","Uniformes y EPIs","Partes Trabajo","Incidencias","Supervisión","Auditorías Limpieza","Certificación ISO 14001","Gestión Residuos","Facturación Limpieza","Presupuestos","Contratos","Renovaciones","Dashboard Limpieza","KPIs Limpieza","Control Acceso","Llaves y Accesos","Horarios Especiales","Productos Eco"],
  energypro:["Plantas Solares","Parques Eólicos","Monitorización SCADA","Producción Energía","Mantenimiento Preventivo","Correctivo","Inspecciones","Termografía","Drones Inspección","Repuestos Energía","Inverter Management","Tracker Solar","Meteorología Energética","Certificados Energéticos","REE Integration","OMIE Mercado","PPA Contratos","Autoconsumo","Baterías/Storage","Cargadores EV","Facturación Energía","Dashboard Energía","KPIs Producción","Rentabilidad Planta","Huella Carbono","ISO 50001","API Red Eléctrica"],
  edupro:["Gestión Alumnos","Matrícula Online","Expediente Académico","Calificaciones","Evaluación Continua","Asistencia Alumnado","Comunicación Familias","Agenda Escolar","Biblioteca","Comedor Escolar","Transporte Escolar","Actividades Extraescolares","Tutoría","Orientación","AMPA","Secretaría Virtual","Gestión Docente","Horarios","Sustituciones","Formación Profesorado","Aula Virtual","Contenidos Digitales","Exámenes Online","Certificados","Actas Evaluación","Documento Académico","SENECA/Séneca Integration","Becas y Ayudas","Dashboard Educativo","KPIs Académicos","Convivencia"],
  publicadmin:["Registro Entrada/Salida","Expedientes","Notificaciones Electrónicas","Firma Digital","Archivo Digital","Gestión Documental","Sede Electrónica","Tramitación","Resoluciones","Decretos","Actas Pleno","Contratación Pública","Licitaciones","Presupuesto Público","Intervención","Tesorería","Recaudación","Padrón Municipal","Censo Electoral","Urbanismo","Licencias","Medio Ambiente","Servicios Sociales","Cultura y Deportes","Policía Local","Bomberos","Protección Civil","Transparencia"],
};

const SECTOR_PRICING = {
  tallerpro:{base:12,perModule:1.5},hotelpro:{base:14,perModule:1.8},translog:{base:13,perModule:1.6},
  retailpro:{base:11,perModule:1.4},aviation:{base:18,perModule:2.2},agrocontrol:{base:10,perModule:1.3},
  healthpro:{base:16,perModule:2.0},construction:{base:13,perModule:1.5},logipro:{base:12,perModule:1.5},
  cleanpro:{base:9,perModule:1.2},energypro:{base:15,perModule:1.8},edupro:{base:11,perModule:1.4},
  publicadmin:{base:14,perModule:1.7},
};

const SECTORS = [
  { id:"tallerpro",name:"TallerPRO",icon:"🔧",color:"#DC2626",desc:"Talleres mecánicos",m:42,badge:"Popular" },
  { id:"hotelpro",name:"HotelPRO",icon:"🏨",color:"#7C3AED",desc:"Hostelería y turismo",m:38,badge:"Nuevo" },
  { id:"translog",name:"TransLog",icon:"🚚",color:"#D97706",desc:"Transporte y logística",m:35 },
  { id:"retailpro",name:"RetailPRO",icon:"🏪",color:"#059669",desc:"Retail y comercio",m:32 },
  { id:"aviation",name:"AviationSuite",icon:"✈️",color:"#2563EB",desc:"Aviación y aeropuertos",m:45 },
  { id:"agrocontrol",name:"AgroControl",icon:"🌿",color:"#16A34A",desc:"Agricultura",m:36 },
  { id:"healthpro",name:"HealthPRO",icon:"🏥",color:"#DB2777",desc:"Sector sanitario",m:38 },
  { id:"construction",name:"ConstructionPRO",icon:"🏗️",color:"#EA580C",desc:"Construcción",m:34 },
  { id:"logipro",name:"LogiPRO",icon:"📦",color:"#4F46E5",desc:"Logística y almacén",m:29 },
  { id:"cleanpro",name:"CleanPRO",icon:"🧹",color:"#0D9488",desc:"Limpieza",m:24 },
  { id:"energypro",name:"EnergyPRO",icon:"⚡",color:"#CA8A04",desc:"Energía renovable",m:27 },
  { id:"edupro",name:"EduPRO Plus",icon:"📚",color:"#9333EA",desc:"Educación",m:31 },
  { id:"publicadmin",name:"PublicAdmin",icon:"🏛️",color:"#6B7280",desc:"Sector público",m:28 },
];

const initEmployees = () => [
  { id:1,name:"María García López",role:"Mecánico Senior",dept:"Taller",status:"active",avatar:"MG",checkedIn:true,loc:"Taller Almería",phone:"+34 612 345 678",email:"maria@sonhidal.es",positionId:1,deviceId:"SAMSUNG-A54-001",deviceLocked:false },
  { id:2,name:"Carlos Rodríguez",role:"Conductor",dept:"Logística",status:"active",avatar:"CR",checkedIn:true,loc:"Ruta MA-201",phone:"+34 623 456 789",email:"carlos@sonhidal.es",positionId:2,deviceId:"IPHONE-15-002",deviceLocked:false },
  { id:3,name:"Ana Martínez Ruiz",role:"Recepcionista",dept:"Admin",status:"active",avatar:"AM",checkedIn:false,loc:"Oficina Central",phone:"+34 634 567 890",email:"ana@sonhidal.es",positionId:3,deviceId:"PIXEL-8-003",deviceLocked:false },
  { id:4,name:"Javier López Sánchez",role:"Técnico Eléctrico",dept:"Mantenimiento",status:"active",avatar:"JL",checkedIn:true,loc:"Obra Málaga",phone:"+34 645 678 901",email:"javier@sonhidal.es",positionId:4,deviceId:"SAMSUNG-S24-004",deviceLocked:false },
  { id:5,name:"Laura Fernández",role:"Contable",dept:"Finanzas",status:"vacation",avatar:"LF",checkedIn:false,loc:"-",phone:"+34 656 789 012",email:"laura@sonhidal.es",positionId:5,deviceId:null,deviceLocked:false },
  { id:6,name:"Pedro Sánchez Gil",role:"Soldador",dept:"Taller",status:"active",avatar:"PS",checkedIn:true,loc:"Taller Almería",phone:"+34 667 890 123",email:"pedro@sonhidal.es",positionId:1,deviceId:"XIAOMI-14-006",deviceLocked:false },
  { id:7,name:"Isabel Torres",role:"Jefa Almacén",dept:"Logística",status:"active",avatar:"IT",checkedIn:true,loc:"Almacén Principal",phone:"+34 678 901 234",email:"isabel@sonhidal.es",positionId:6,deviceId:"IPHONE-14-007",deviceLocked:false },
  { id:8,name:"Miguel Ángel Ruiz",role:"Pintor",dept:"Taller",status:"sick",avatar:"MR",checkedIn:false,loc:"-",phone:"+34 689 012 345",email:"miguel@sonhidal.es",positionId:1,deviceId:"SAMSUNG-A34-008",deviceLocked:true },
];

const initTasks = () => [
  { id:1,title:"Revisión ITV Furgoneta Transit",assignee:"María García",assigneeId:1,priority:"high",status:"in_progress",due:"2026-02-12",sector:"tallerpro",desc:"Preparar documentación y llevar a ITV" },
  { id:2,title:"Inventario herramientas almacén",assignee:"Isabel Torres",assigneeId:7,priority:"medium",status:"pending",due:"2026-02-14",sector:"core",desc:"Contar y registrar todas las herramientas" },
  { id:3,title:"Reparación ABS Seat León",assignee:"Pedro Sánchez",assigneeId:6,priority:"urgent",status:"in_progress",due:"2026-02-11",sector:"tallerpro",desc:"Diagnóstico y reparación sistema ABS" },
  { id:4,title:"Entrega ruta MA-201",assignee:"Carlos Rodríguez",assigneeId:2,priority:"high",status:"completed",due:"2026-02-11",sector:"translog",desc:"Entregar paquetes ruta completa" },
  { id:5,title:"Nóminas febrero",assignee:"Laura Fernández",assigneeId:5,priority:"medium",status:"pending",due:"2026-02-15",sector:"core",desc:"Actualizar registros nóminas" },
  { id:6,title:"Formación PRL",assignee:"Ana Martínez",assigneeId:3,priority:"low",status:"pending",due:"2026-02-20",sector:"core",desc:"Formación prevención riesgos" },
  { id:7,title:"Calibración equipos",assignee:"Javier López",assigneeId:4,priority:"medium",status:"in_progress",due:"2026-02-13",sector:"tallerpro",desc:"Calibrar equipos de diagnóstico" },
];

const initVehicles = () => [
  { id:1,name:"Ford Transit",plate:"1234-ABC",type:"Furgoneta",status:"in_use",userId:2,km:87340,nextITV:"2026-06-15",insurance:"2026-12-01" },
  { id:2,name:"Seat León",plate:"5678-DEF",type:"Turismo",status:"maintenance",userId:null,km:42100,nextITV:"2026-09-20",insurance:"2026-08-15" },
  { id:3,name:"Renault Clio",plate:"9012-GHI",type:"Turismo",status:"available",userId:null,km:31500,nextITV:"2026-03-10",insurance:"2027-01-20" },
  { id:4,name:"Mercedes Sprinter",plate:"3456-JKL",type:"Furgón",status:"in_use",userId:7,km:115200,nextITV:"2026-11-05",insurance:"2026-10-10" },
  { id:5,name:"Toyota Hilux",plate:"7890-MNO",type:"Pick-up",status:"available",userId:null,km:56780,nextITV:"2026-08-22",insurance:"2027-03-15" },
];

const initTools = () => [
  { id:1,name:"Taladro Bosch GSR 18V",cat:"Eléctrica",serial:"BSH-2024-001",status:"in_use",userId:4,condition:"good",qr:"QR001" },
  { id:2,name:"Soldadora MIG Lincoln",cat:"Eléctrica",serial:"LNK-2023-045",status:"in_use",userId:6,condition:"good",qr:"QR002" },
  { id:3,name:"Compresor Atlas 50L",cat:"Neumática",serial:"ATL-2024-012",status:"available",userId:null,condition:"excellent",qr:"QR003" },
  { id:4,name:"Elevador 2 columnas",cat:"Taller",serial:"ELV-2022-003",status:"in_use",userId:1,condition:"good",qr:"QR004" },
  { id:5,name:"Juego llaves Torx",cat:"Manual",serial:"TRX-2024-100",status:"available",userId:null,condition:"fair",qr:"QR005" },
  { id:6,name:"Multímetro Fluke 87V",cat:"Medición",serial:"FLK-2023-087",status:"in_use",userId:4,condition:"excellent",qr:"QR006" },
  { id:7,name:"Casco seguridad 3M",cat:"EPI",serial:"3M-2025-200",status:"in_use",userId:1,condition:"good",qr:"QR007" },
  { id:8,name:"Gafas protección Uvex",cat:"EPI",serial:"UVX-2025-050",status:"available",userId:null,condition:"good",qr:"QR008" },
];

const initPositions = () => [
  { id:1,name:"Mecánico Senior",dept:"Taller",salary:2200,reqs:["Carnet B","FP Automoción","3 años exp."] },
  { id:2,name:"Conductor",dept:"Logística",salary:1900,reqs:["Carnet C+E","CAP","ADR"] },
  { id:3,name:"Recepcionista",dept:"Admin",salary:1600,reqs:["Atención al cliente","Idiomas"] },
  { id:4,name:"Técnico Eléctrico",dept:"Mantenimiento",salary:2100,reqs:["FP Electricidad","PRL"] },
  { id:5,name:"Contable",dept:"Finanzas",salary:2000,reqs:["Grado ADE","ContaPlus"] },
  { id:6,name:"Jefe Almacén",dept:"Logística",salary:2300,reqs:["Logística","Carretilla","SAP"] },
];

const initHolidays = () => [
  { id:1,name:"Año Nuevo",date:"2026-01-01",type:"holiday",recurring:true,all:true },
  { id:2,name:"Día de Andalucía",date:"2026-02-28",type:"holiday",recurring:true,all:true },
  { id:3,name:"Semana Santa",date:"2026-04-02",type:"holiday",recurring:false,all:true },
  { id:4,name:"Día del Trabajo",date:"2026-05-01",type:"holiday",recurring:true,all:true },
  { id:5,name:"Fiesta Nacional",date:"2026-10-12",type:"holiday",recurring:true,all:true },
  { id:6,name:"Navidad",date:"2026-12-25",type:"holiday",recurring:true,all:true },
];

const initDeliveries = () => [
  { id:1,type:"vehicle",resourceName:"Ford Transit",action:"delivery",from:"Admin",to:"Carlos Rodríguez",fromConf:true,toConf:true,date:"2026-02-10",condDel:"good",kmDel:87200,notes:"" },
  { id:2,type:"tool",resourceName:"Taladro Bosch GSR 18V",action:"delivery",from:"Almacén",to:"Javier López",fromConf:true,toConf:true,date:"2026-02-09",condDel:"good",notes:"" },
  { id:3,type:"tool",resourceName:"Soldadora MIG Lincoln",action:"delivery",from:"Almacén",to:"Pedro Sánchez",fromConf:true,toConf:false,date:"2026-02-11",condDel:"good",notes:"Pendiente confirmación" },
];

const initReminders = () => [
  { id:1,userId:1,type:"time_entry",title:"Recordatorio fichaje entrada",time:"07:50",recurring:true,channels:["push"],status:"active" },
  { id:2,userId:1,type:"time_entry",title:"Alarma fichaje entrada",time:"08:05",recurring:true,channels:["push","email"],status:"active" },
  { id:3,userId:2,type:"maintenance",title:"ITV Ford Transit",time:"2026-06-01",recurring:false,channels:["email"],status:"pending" },
  { id:4,userId:7,type:"task",title:"Inventario mensual",time:"2026-03-01",recurring:true,channels:["push"],status:"active" },
];

const initInventory = () => [
  { id:1,name:"Carpa 6×12m Blanca",cat:"Carpas",sku:"CARPA-6x12-001",stock:4,available:2,rented:1,inEvent:1,condition:"excellent",location:"Almacén Principal",assignedTo:null,assignedEvent:"Boda Martínez 15/02",acquiredDate:"2023-06-15",acquiredCost:2800,rentalPrice:350,rentalUnit:"día",totalRentals:28,totalRevenue:9800,img:"🎪" },
  { id:2,name:"Mesa Redonda 150cm",cat:"Mobiliario",sku:"MESA-R150-010",stock:40,available:25,rented:10,inEvent:5,condition:"good",location:"Almacén Principal",assignedTo:"Isabel Torres",assignedEvent:"Congreso Tech 20/02",acquiredDate:"2022-03-10",acquiredCost:120,rentalPrice:8,rentalUnit:"día",totalRentals:180,totalRevenue:1440,img:"🪑" },
  { id:3,name:"Silla Plegable Premium",cat:"Mobiliario",sku:"SILLA-PL-050",stock:200,available:120,rented:50,inEvent:30,condition:"good",location:"Almacén Principal",assignedTo:null,assignedEvent:"Varios",acquiredDate:"2022-01-20",acquiredCost:35,rentalPrice:2,rentalUnit:"día",totalRentals:4200,totalRevenue:8400,img:"💺" },
  { id:4,name:"Equipo Sonido JBL 1000W",cat:"Audio/Visual",sku:"AUDIO-JBL-003",stock:3,available:1,rented:1,inEvent:1,condition:"excellent",location:"En ruta — Carlos R.",assignedTo:"Carlos Rodríguez",assignedEvent:"Festival Almería 12/02",acquiredDate:"2024-01-10",acquiredCost:4500,rentalPrice:200,rentalUnit:"día",totalRentals:45,totalRevenue:9000,img:"🔊" },
  { id:5,name:"Pantalla LED 3×2m",cat:"Audio/Visual",sku:"LED-3x2-002",stock:2,available:1,rented:1,inEvent:0,condition:"good",location:"Almacén B",assignedTo:null,assignedEvent:null,acquiredDate:"2024-06-20",acquiredCost:8500,rentalPrice:450,rentalUnit:"día",totalRentals:22,totalRevenue:9900,img:"📺" },
  { id:6,name:"Generador 5000W",cat:"Energía",sku:"GEN-5000-001",stock:2,available:1,rented:0,inEvent:1,condition:"fair",location:"Obra Málaga",assignedTo:"Javier López",assignedEvent:"Obra Residencial",acquiredDate:"2021-09-05",acquiredCost:3200,rentalPrice:120,rentalUnit:"día",totalRentals:60,totalRevenue:7200,img:"⚡" },
  { id:7,name:"Iluminación LED Pack 20u",cat:"Iluminación",sku:"LUZ-LED-020",stock:5,available:3,rented:1,inEvent:1,condition:"excellent",location:"Almacén Principal",assignedTo:null,assignedEvent:"Boda Martínez 15/02",acquiredDate:"2024-11-01",acquiredCost:600,rentalPrice:80,rentalUnit:"día",totalRentals:18,totalRevenue:1440,img:"💡" },
  { id:8,name:"Tarima Escenario 4×3m",cat:"Escenario",sku:"TAR-4x3-002",stock:3,available:2,rented:0,inEvent:1,condition:"good",location:"Almacén Principal",assignedTo:null,assignedEvent:"Festival Almería 12/02",acquiredDate:"2022-07-15",acquiredCost:1800,rentalPrice:180,rentalUnit:"día",totalRentals:35,totalRevenue:6300,img:"🎭" },
  { id:9,name:"Mantelería Blanca Pack 10",cat:"Textil",sku:"TEX-MBL-010",stock:15,available:10,rented:3,inEvent:2,condition:"good",location:"Almacén Principal",assignedTo:null,assignedEvent:null,acquiredDate:"2023-04-01",acquiredCost:180,rentalPrice:15,rentalUnit:"día",totalRentals:95,totalRevenue:1425,img:"🏳️" },
  { id:10,name:"Calefactor Industrial",cat:"Climatización",sku:"CLIM-CAL-005",stock:6,available:4,rented:1,inEvent:1,condition:"good",location:"Almacén B",assignedTo:null,assignedEvent:"Congreso Tech 20/02",acquiredDate:"2023-11-10",acquiredCost:450,rentalPrice:40,rentalUnit:"día",totalRentals:30,totalRevenue:1200,img:"🔥" },
];

/* ═══════════════════════════════════════════════
   UTILITY COMPONENTS
   ═══════════════════════════════════════════════ */
const Badge = ({children,color="blue",sz="sm"}) => {
  const m={blue:"#DBEAFE:#1D4ED8",green:"#D1FAE5:#065F46",red:"#FEE2E2:#991B1B",yellow:"#FEF3C7:#92400E",purple:"#EDE9FE:#5B21B6",gray:"#F1F5F9:#475569",orange:"#FED7AA:#9A3412"};
  const [bg,fg]=(m[color]||m.blue).split(":");
  return <span style={{background:bg,color:fg,padding:sz==="xs"?"1px 6px":"2px 10px",borderRadius:99,fontSize:sz==="xs"?10:11,fontWeight:600,letterSpacing:.3,whiteSpace:"nowrap"}}>{children}</span>;
};
const Av = ({ini,sz=36,col=C.priL}) => <div style={{width:sz,height:sz,borderRadius:"50%",background:`${col}20`,color:col,display:"flex",alignItems:"center",justifyContent:"center",fontSize:sz*.36,fontWeight:700,flexShrink:0}}>{ini}</div>;

const SC = ({icon:I,label,value,change,up,color,onClick}) => (
  <div onClick={onClick} style={{background:"#fff",borderRadius:14,padding:"18px 22px",boxShadow:"0 1px 3px rgba(0,0,0,.05)",border:"1px solid #E5E7EB",cursor:onClick?"pointer":"default",transition:"all .2s",position:"relative",overflow:"hidden"}} onMouseEnter={e=>{if(onClick){e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 20px rgba(0,0,0,.08)"}}} onMouseLeave={e=>{if(onClick){e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="0 1px 3px rgba(0,0,0,.05)"}}}>
    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
      <div><p style={{fontSize:11,color:C.txtL,fontWeight:600,margin:0,textTransform:"uppercase",letterSpacing:.8}}>{label}</p><p style={{fontSize:26,fontWeight:700,color:C.txt,margin:"4px 0 0"}}>{value}</p>
        {change&&<div style={{display:"flex",alignItems:"center",gap:3,marginTop:4}}>{up?<ArrowUp size={13} color={C.ok}/>:<ArrowDown size={13} color={C.err}/>}<span style={{fontSize:11,color:up?C.ok:C.err,fontWeight:600}}>{change}</span></div>}
      </div>
      <div style={{width:42,height:42,borderRadius:11,background:`${color}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><I size={20} color={color}/></div>
    </div>
  </div>
);

const Btn = ({children,primary,danger,small,onClick,icon:I,disabled,...p}) => (
  <button disabled={disabled} onClick={onClick} style={{padding:small?"6px 12px":"9px 16px",borderRadius:10,border:primary||danger?"none":"1px solid #E5E7EB",background:disabled?"#E5E7EB":danger?C.err:primary?C.priL:"#fff",color:disabled?C.txtL:primary||danger?"#fff":C.txt,fontSize:small?12:13,fontWeight:600,cursor:disabled?"not-allowed":"pointer",display:"flex",alignItems:"center",gap:6,transition:"all .15s",...p.style}} {...p}>{I&&<I size={small?13:15}/>}{children}</button>
);

const Input = ({label,value,onChange,type="text",placeholder,...p}) => (
  <div style={{display:"flex",flexDirection:"column",gap:4,...p.style}}>
    {label&&<label style={{fontSize:12,fontWeight:600,color:C.txtL}}>{label}</label>}
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{padding:"8px 12px",borderRadius:8,border:"1px solid #E5E7EB",fontSize:13,outline:"none",color:C.txt,background:"#fff"}}/>
  </div>
);

const Select = ({label,value,onChange,options,style:s}) => (
  <div style={{display:"flex",flexDirection:"column",gap:4,...s}}>
    {label&&<label style={{fontSize:12,fontWeight:600,color:C.txtL}}>{label}</label>}
    <select value={value} onChange={e=>onChange(e.target.value)} style={{padding:"8px 12px",borderRadius:8,border:"1px solid #E5E7EB",fontSize:13,outline:"none",color:C.txt,background:"#fff"}}>
      {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Modal = ({open,onClose,title,children,wide}) => {
  if(!open) return null;
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.4)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:16,padding:20,width:"100%",maxWidth:wide?640:480,maxHeight:"85vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,.2)",margin:"0 12px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <h3 style={{fontSize:18,fontWeight:700,margin:0}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer"}}><X size={20} color={C.txtL}/></button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Tab = ({tabs,active,onChange}) => (
  <div style={{display:"flex",gap:4,marginBottom:16,borderBottom:"2px solid #E5E7EB",paddingBottom:0}}>
    {tabs.map(t=><button key={t.id} onClick={()=>onChange(t.id)} style={{padding:"8px 16px",fontSize:13,fontWeight:600,border:"none",borderBottom:active===t.id?`2px solid ${C.priL}`:"2px solid transparent",color:active===t.id?C.priL:C.txtL,background:"none",cursor:"pointer",marginBottom:-2}}>{t.label}{t.count!=null&&<span style={{marginLeft:6,fontSize:11,background:active===t.id?"#DBEAFE":"#F1F5F9",padding:"1px 7px",borderRadius:99}}>{t.count}</span>}</button>)}
  </div>
);

const TH = ({children}) => <th style={{padding:"10px 14px",fontSize:11,fontWeight:600,color:C.txtL,textAlign:"left",textTransform:"uppercase",letterSpacing:.5,background:"#F9FAFB"}}>{children}</th>;
const TD = ({children,...p}) => <td style={{padding:"10px 14px",fontSize:13,...p.style}}>{children}</td>;

const Section = ({title,action,actionLabel,children}) => (
  <div style={{marginBottom:20}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
      <h3 style={{fontSize:17,fontWeight:700,margin:0,color:C.txt}}>{title}</h3>
      {action&&<button onClick={action} style={{background:"none",border:"none",color:C.priL,fontSize:12,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>{actionLabel||"Ver todo"}<ChevronRight size={13}/></button>}
    </div>
    {children}
  </div>
);

const Card = ({children,...p}) => <div style={{background:"#fff",borderRadius:14,border:"1px solid #E5E7EB",overflow:"hidden",...p.style}}>{children}</div>;

/* ═══════════════════════════════════════════════
   SIDEBAR
   ═══════════════════════════════════════════════ */
const Sidebar = ({page,go,col,setCol,mobileOpen,setMobileOpen}) => {
  const [secO,setSecO]=useState(false);
  const nav=[
    {id:"dashboard",l:"Dashboard",i:Home},
    {id:"fichaje",l:"Fichaje",i:Clock,b:"Live"},
    {id:"employees",l:"Empleados",i:Users},
    {id:"tasks",l:"Tareas",i:ClipboardList,b:"3"},
    {id:"shifts",l:"Turnos Partidos",i:RefreshCw},
    {id:"calendar",l:"Calendario",i:Calendar},
    {id:"holidays",l:"Festivos",i:Star},
    {id:"payroll",l:"Nóminas",i:FileText},
    {id:"vehicles",l:"Vehículos",i:Car},
    {id:"tools",l:"Herramientas",i:Wrench},
    {id:"positions",l:"Puestos",i:Briefcase},
    {id:"deliveries",l:"Entregas",i:Package},
    {id:"devices",l:"Dispositivos",i:Smartphone},
    {id:"reminders",l:"Recordatorios",i:Bell},
    {id:"inventory",l:"Almacén / Alquiler",i:Package,b:"★"},
    {id:"chat",l:"Chat",i:MessageSquare,b:"5"},
    {id:"reports",l:"Reportes",i:BarChart3},
    {id:"maps",l:"Mapas",i:MapPin},
    {id:"history",l:"Historial 5 años",i:History},
    {id:"agrocontrol",l:"🌿 AgroControl",i:Leaf,b:"★"},
  ];
  const SI=({id,l,i:I,b,indent})=>(
    <button onClick={()=>{go(id);if(setMobileOpen)setMobileOpen(false)}} style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:indent?"7px 14px 7px 40px":"8px 14px",background:page===id?"rgba(255,255,255,.12)":"transparent",border:"none",borderRadius:8,color:page===id?"#fff":"rgba(255,255,255,.6)",cursor:"pointer",fontSize:13,fontWeight:page===id?600:400,transition:"all .12s",textAlign:"left",borderLeft:page===id?"3px solid #E85D26":"3px solid transparent"}} onMouseEnter={e=>{if(page!==id)e.currentTarget.style.background="rgba(255,255,255,.06)"}} onMouseLeave={e=>{if(page!==id)e.currentTarget.style.background="transparent"}}>
      {I&&<I size={16}/>}<span style={{flex:1}}>{l}</span>{b&&<span style={{background:C.acc,color:"#fff",fontSize:9,fontWeight:700,padding:"1px 6px",borderRadius:99}}>{b}</span>}
    </button>
  );
  return (<>
    {mobileOpen&&<div onClick={()=>setMobileOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:998}}/>}
    <div style={{width:mobileOpen!=null?(mobileOpen?250:0):(col?66:250),height:"100vh",background:"linear-gradient(195deg,#091A2A 0%,#0F2B46 50%,#1B3D5C 100%)",display:"flex",flexDirection:"column",transition:"all .25s",flexShrink:0,position:mobileOpen!=null?"fixed":"relative",left:0,top:0,boxShadow:"4px 0 16px rgba(0,0,0,.15)",zIndex:999,transform:mobileOpen!=null?(mobileOpen?"translateX(0)":"translateX(-260px)"):"none",overflow:"visible",minWidth:mobileOpen!=null?(mobileOpen?250:0):(col?66:250)}}>
      <div style={{padding:"16px 14px 10px",display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid rgba(255,255,255,.06)",flexShrink:0}}>
        <div style={{width:34,height:34,borderRadius:9,background:"linear-gradient(135deg,#E85D26,#F08050)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:"#fff",fontSize:14,flexShrink:0}}>MT</div>
        {!col&&<div><div style={{color:"#fff",fontWeight:700,fontSize:15,lineHeight:1.1}}>Mi Trabajo</div><div style={{color:"rgba(255,255,255,.4)",fontSize:9,fontWeight:500,letterSpacing:1.5,textTransform:"uppercase"}}>SaaS RRHH · RGPD</div></div>}
      </div>
      <div style={{flex:1,padding:"8px 6px",overflowY:"auto",overflowX:"hidden",display:"flex",flexDirection:"column",gap:1,WebkitOverflowScrolling:"touch"}}>
        {!col&&<div style={{color:"rgba(255,255,255,.3)",fontSize:9,fontWeight:600,letterSpacing:1.5,textTransform:"uppercase",padding:"6px 14px 2px"}}>PRINCIPAL</div>}
        {nav.map(n=>col?<button key={n.id} onClick={()=>{go(n.id);if(setMobileOpen)setMobileOpen(false)}} title={n.l} style={{width:40,height:40,borderRadius:8,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",margin:"1px auto",background:page===n.id?"rgba(255,255,255,.12)":"transparent",color:page===n.id?"#fff":"rgba(255,255,255,.5)",position:"relative"}}><n.i size={18}/>{n.b&&<span style={{position:"absolute",top:3,right:3,width:7,height:7,borderRadius:"50%",background:C.acc}}/>}</button>:<SI key={n.id} {...n}/>)}
        {!col&&<>
          <div style={{height:1,background:"rgba(255,255,255,.06)",margin:"6px 14px"}}/>
          <button onClick={()=>setSecO(!secO)} style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"8px 14px",background:"transparent",border:"none",color:"rgba(255,255,255,.6)",cursor:"pointer",fontSize:13,borderRadius:8}}>
            <Building2 size={16}/><span style={{flex:1,textAlign:"left"}}>Sectores</span><span style={{background:"rgba(232,93,38,.2)",color:C.acc,fontSize:9,fontWeight:700,padding:"1px 5px",borderRadius:99}}>13</span>{secO?<ChevronDown size={13}/>:<ChevronRight size={13}/>}
          </button>
          {secO&&SECTORS.map(s=><SI key={s.id} id={`sector-${s.id}`} l={s.name} indent/>)}
          <div style={{height:1,background:"rgba(255,255,255,.06)",margin:"6px 14px"}}/>
          <div style={{color:"rgba(255,255,255,.3)",fontSize:9,fontWeight:600,letterSpacing:1.5,textTransform:"uppercase",padding:"6px 14px 2px"}}>ADMIN</div>
          <SI id="admin-users" l="Usuarios" i={UserCheck}/>
          <SI id="admin-payroll" l="Nóminas Admin" i={DollarSign}/>
          <SI id="audit" l="Auditoría RGPD" i={Shield}/>
          <SI id="pricing" l="Planes y Precios" i={Tag}/>
          <SI id="settings" l="Configuración" i={Settings}/>
          <SI id="landing" l="Landing Page" i={Globe}/>
        </>}
      </div>
      {!col&&<div style={{padding:"10px 12px",borderTop:"1px solid rgba(255,255,255,.06)",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"7px 9px",borderRadius:8,background:"rgba(255,255,255,.04)"}}>
          <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#E85D26,#F08050)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:11}}>AD</div>
          <div style={{flex:1}}><div style={{color:"#fff",fontSize:12,fontWeight:600}}>Admin Demo</div><div style={{color:"rgba(255,255,255,.35)",fontSize:10}}>Sonhidal S.L.</div></div>
        </div>
      </div>}
      {mobileOpen==null&&<button onClick={()=>setCol(!col)} style={{position:"absolute",top:24,right:-12,width:24,height:24,borderRadius:"50%",background:"#fff",border:"2px solid #E5E7EB",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 2px 6px rgba(0,0,0,.1)",zIndex:10}}>{col?<ChevronRight size={12} color={C.pri}/>:<ChevronLeft size={12} color={C.pri}/>}</button>}
    </div>
  </>);
};

const Header = ({title,sub,onMenu}) => {
  const [t,setT]=useState(new Date());
  useEffect(()=>{const i=setInterval(()=>setT(new Date()),1000);return()=>clearInterval(i)},[]);
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",background:"#fff",borderBottom:"1px solid #E5E7EB",flexShrink:0,gap:8}}>
      <div style={{display:"flex",alignItems:"center",gap:10,minWidth:0}}>{onMenu&&<button onClick={onMenu} style={{background:"none",border:"none",cursor:"pointer",padding:4,display:"flex",flexShrink:0}}><Menu size={22} color={C.txt}/></button>}<div style={{minWidth:0}}><h1 style={{fontSize:18,fontWeight:700,color:C.txt,margin:0,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{title}</h1>{sub&&<p style={{fontSize:11,color:C.txtL,margin:"1px 0 0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{sub}</p>}</div></div>
      <div style={{display:"flex",alignItems:"center",gap:14}}>
        <div style={{textAlign:"right"}}><div style={{fontSize:17,fontWeight:700,color:C.pri,fontVariantNumeric:"tabular-nums"}}>{t.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</div></div>
        <button style={{position:"relative",background:"none",border:"none",cursor:"pointer",padding:6}}><Bell size={18} color={C.txtL}/><span style={{position:"absolute",top:2,right:2,width:8,height:8,borderRadius:"50%",background:C.err,border:"2px solid #fff"}}/></button>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   PAGE: DASHBOARD EMPRESA
   ═══════════════════════════════════════════════ */
const DashboardPage = ({go,emps,tasks:tk,vehs}) => {
  const att=[{day:"Lun",p:45,a:3},{day:"Mar",p:46,a:2},{day:"Mié",p:44,a:4},{day:"Jue",p:47,a:1},{day:"Vie",p:43,a:5},{day:"Sáb",p:12,a:0}];
  const hrs=[{m:"Sep",h:6840},{m:"Oct",h:7120},{m:"Nov",h:7340},{m:"Dic",h:6280},{m:"Ene",h:7450},{m:"Feb",h:3200}];
  const dep=[{name:"Taller",value:18,color:"#DC2626"},{name:"Logística",value:12,color:"#2563EB"},{name:"Admin",value:8,color:"#059669"},{name:"Mant.",value:6,color:"#D97706"},{name:"Finanzas",value:4,color:"#7C3AED"}];
  const active=emps.filter(e=>e.status==="active").length;
  const checked=emps.filter(e=>e.checkedIn).length;
  const pend=tk.filter(t=>t.status!=="completed").length;
  const vUse=vehs.filter(v=>v.status==="in_use").length;

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg5" style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:20}}>
      <SC icon={Users} label="Empleados" value={emps.length} change={`${active} activos`} up color={C.info} onClick={()=>go("employees")}/>
      <SC icon={Clock} label="Fichados Hoy" value={checked} change={`${Math.round(checked/emps.length*100)}%`} up color={C.ok} onClick={()=>go("fichaje")}/>
      <SC icon={ClipboardList} label="Tareas Pend." value={pend} color={C.warn} onClick={()=>go("tasks")}/>
      <SC icon={Car} label="Vehículos" value={`${vUse}/${vehs.length}`} color={C.priL} onClick={()=>go("vehicles")}/>
      <SC icon={Shield} label="RGPD" value="✓" change="Cumplimiento" up color={C.ok} onClick={()=>go("audit")}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:20}}>
      <Card style={{padding:20}}>
        <Section title="Asistencia Semanal">
          <ResponsiveContainer width="100%" height={200}><BarChart data={att} barGap={4}><CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="day" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{borderRadius:8,border:"none",boxShadow:"0 4px 12px rgba(0,0,0,.08)"}}/><Bar dataKey="p" fill={C.priL} radius={[5,5,0,0]} name="Presentes"/><Bar dataKey="a" fill="#FCA5A5" radius={[5,5,0,0]} name="Ausentes"/></BarChart></ResponsiveContainer>
        </Section>
      </Card>
      <Card style={{padding:20}}>
        <Section title="Departamentos">
          <ResponsiveContainer width="100%" height={140}><PieChart><Pie data={dep} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value" stroke="none">{dep.map((d,i)=><Cell key={i} fill={d.color}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center"}}>{dep.map(d=><div key={d.name} style={{display:"flex",alignItems:"center",gap:3,fontSize:10}}><div style={{width:7,height:7,borderRadius:"50%",background:d.color}}/><span style={{color:C.txtL}}>{d.name} ({d.value})</span></div>)}</div>
        </Section>
      </Card>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
      <Card style={{padding:20}}>
        <Section title="Horas Trabajadas (Total)">
          <ResponsiveContainer width="100%" height={170}><AreaChart data={hrs}><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.priL} stopOpacity={.3}/><stop offset="95%" stopColor={C.priL} stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="m" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{borderRadius:8,border:"none"}}/><Area type="monotone" dataKey="h" stroke={C.priL} fill="url(#hg)" strokeWidth={2} name="Horas"/></AreaChart></ResponsiveContainer>
        </Section>
      </Card>
      <Card style={{padding:20}}>
        <Section title="Actividad Reciente">
          <div style={{display:"flex",flexDirection:"column",gap:8}}>{[
            {t:"08:02",i:CheckCircle,c:C.ok,x:"María García fichó entrada — PIN + Geolocalización ✓"},
            {t:"08:05",i:Car,c:C.info,x:"Carlos Rodríguez recogió Ford Transit (1234-ABC)"},
            {t:"08:12",i:ClipboardList,c:C.warn,x:"Nueva tarea: Revisión ITV Transit"},
            {t:"08:15",i:Users,c:C.priL,x:"Pedro Sánchez fichó entrada — Dispositivo verificado ✓"},
            {t:"08:20",i:AlertTriangle,c:C.err,x:"Miguel Á. Ruiz — baja médica registrada"},
            {t:"08:30",i:Wrench,c:"#7C3AED",x:"Javier López recibió Taladro Bosch (QR-001)"},
          ].map((a,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",gap:8}}><div style={{width:28,height:28,borderRadius:7,background:`${a.c}12`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><a.i size={13} color={a.c}/></div><div style={{flex:1}}><p style={{fontSize:12,color:C.txt,margin:0,lineHeight:1.3}}>{a.x}</p><span style={{fontSize:10,color:C.txtL}}>{a.t}</span></div></div>)}</div>
        </Section>
      </Card>
    </div>
    <Card style={{padding:20}}>
      <Section title="Módulos Sectoriales" action={()=>go("sectors")} actionLabel="Ver 13 sectores">
        <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>{SECTORS.slice(0,8).map(s=><div key={s.id} onClick={()=>go(`sector-${s.id}`)} style={{padding:14,borderRadius:10,border:"1px solid #E5E7EB",cursor:"pointer",transition:"all .12s",background:"#FAFBFC"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=s.color;e.currentTarget.style.background=`${s.color}08`}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#E5E7EB";e.currentTarget.style.background="#FAFBFC"}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}><span style={{fontSize:20}}>{s.icon}</span><span style={{fontSize:12,fontWeight:600}}>{s.name}</span></div><div style={{fontSize:10,color:C.txtL}}>{s.m} módulos</div></div>)}</div>
      </Section>
    </Card>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: FICHAJE (SIN RECONOCIMIENTO FACIAL)
   ═══════════════════════════════════════════════ */
const FichajePage = ({emps,setEmps}) => {
  const [geo,setGeo]=useState("inside");
  const [pin,setPin]=useState("");
  const [entries,setEntries]=useState([
    {type:"Entrada Mañana",time:"08:02",geo:true,device:true,pin:true},
    {type:"Salida Mañana",time:"13:05",geo:true,device:true,pin:true},
  ]);
  const [phase,setPhase]=useState(2); // 0=entM,1=salM,2=entT,3=salT

  const labels=["Entrada Mañana","Salida Mañana","Entrada Tarde","Salida Tarde"];
  const doFichar=()=>{
    if(pin.length<4){alert("Introduce tu PIN de 4 dígitos");return;}
    setGeo("checking");
    setTimeout(()=>{
      setGeo("inside");
      const now=new Date();
      setEntries(p=>[...p,{type:labels[phase],time:now.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}),geo:true,device:true,pin:true}]);
      setPhase(p=>Math.min(p+1,3));
      setPin("");
    },1200);
  };

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:20}}>
      <div style={{background:"linear-gradient(135deg,#0F2B46 0%,#1B5E94 100%)",borderRadius:16,padding:28,color:"#fff",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-30,right:-30,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.04)"}}/>
        <h3 style={{fontSize:17,fontWeight:600,margin:"0 0 6px"}}>Sistema de Fichaje — Solo Móvil</h3>
        <p style={{fontSize:12,opacity:.65,margin:"0 0 10px"}}>📱 Solo desde app móvil · Geofencing 50m · PIN personal · Dispositivo verificado · Sin biometría</p>
        <div style={{display:"flex",alignItems:"center",gap:6,padding:"7px 10px",background:"rgba(232,93,38,.2)",borderRadius:8,marginBottom:12}}>
          <Smartphone size={14} color="#F08050"/><span style={{fontSize:11,color:"#F08050",fontWeight:600}}>⚠️ El fichaje SOLO funciona desde la app móvil del trabajador. Desde escritorio solo se visualiza.</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14,padding:"9px 12px",background:"rgba(255,255,255,.08)",borderRadius:10}}>
          <MapPin size={16}/><div style={{flex:1}}><div style={{fontSize:11,opacity:.5}}>Ubicación</div><div style={{fontSize:13,fontWeight:600}}>Taller Almería — Ctra. Ronda 215, 04005</div></div>
          <div style={{display:"flex",alignItems:"center",gap:4}}>
            {geo==="inside"?<CheckCircle size={15} color="#4ADE80"/>:geo==="checking"?<RefreshCw size={15} style={{animation:"spin 1s linear infinite"}}/>:<XCircle size={15} color="#FCA5A5"/>}
            <span style={{fontSize:11,fontWeight:600,color:geo==="inside"?"#4ADE80":"#fff"}}>{geo==="inside"?"Dentro 50m":geo==="checking"?"Verificando...":"Fuera"}</span>
          </div>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:14}}>
          <div style={{flex:1,display:"flex",alignItems:"center",gap:5,padding:"7px 10px",background:"rgba(255,255,255,.07)",borderRadius:8}}><Key size={14}/><span style={{fontSize:11}}>PIN de fichaje</span></div>
          <div style={{flex:1,display:"flex",alignItems:"center",gap:5,padding:"7px 10px",background:"rgba(255,255,255,.07)",borderRadius:8}}><Smartphone size={14}/><span style={{fontSize:11}}>Dispositivo ✓</span></div>
          <div style={{flex:1,display:"flex",alignItems:"center",gap:5,padding:"7px 10px",background:"rgba(255,255,255,.07)",borderRadius:8}}><MapPin size={14}/><span style={{fontSize:11}}>Geofence ✓</span></div>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:14}}>
          <input value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,"").slice(0,4))} placeholder="PIN 4 dígitos" type="password" maxLength={4} style={{flex:1,padding:"10px 14px",borderRadius:10,border:"none",background:"rgba(255,255,255,.15)",color:"#fff",fontSize:16,textAlign:"center",letterSpacing:8,outline:"none"}}/>
        </div>
        <button onClick={doFichar} disabled={phase>3} style={{width:"100%",padding:"13px",borderRadius:10,border:"none",cursor:phase>3?"not-allowed":"pointer",background:phase%2===1?"linear-gradient(135deg,#DC2626,#EF4444)":"linear-gradient(135deg,#059669,#10B981)",color:"#fff",fontSize:15,fontWeight:700,opacity:phase>3?.5:1}}>
          {phase>3?"Jornada completada ✓":geo==="checking"?"Verificando ubicación...":phase%2===0?`🟢 ${labels[phase]}`:`🔴 ${labels[phase]}`}
        </button>
        <p style={{fontSize:10,opacity:.4,margin:"8px 0 0",textAlign:"center"}}>⚖️ Cumple RD 8/2019 · Art. 9 RGPD · Sin biometría · 📱 Firma solo desde móvil</p>
      </div>
      <Card style={{padding:20}}>
        <Section title={`Fichajes Hoy — ${new Date().toLocaleDateString("es-ES")}`}>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {entries.map((e,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:"#F9FAFB",borderRadius:10}}>
              <div style={{width:36,height:36,borderRadius:9,background:e.type.includes("Entrada")?"#D1FAE5":"#FEE2E2",display:"flex",alignItems:"center",justifyContent:"center"}}>{e.type.includes("Entrada")?<ArrowDown size={16} color="#059669"/>:<ArrowUp size={16} color="#DC2626"/>}</div>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>{e.type}</div><div style={{fontSize:11,color:C.txtL}}>{e.geo&&"📍 Geofence ✓"}{e.pin&&" 🔑 PIN ✓"}{e.device&&" 📱 Dispositivo ✓"}</div></div>
              <div style={{textAlign:"right"}}><div style={{fontSize:17,fontWeight:700,color:C.pri,fontVariantNumeric:"tabular-nums"}}>{e.time}</div><Badge color="green">Verificado</Badge></div>
            </div>)}
            {entries.length<4&&<div style={{padding:"10px 12px",background:"#F9FAFB",borderRadius:10,border:"2px dashed #E5E7EB",textAlign:"center",color:C.txtL,fontSize:12}}>{4-entries.length} fichaje(s) restante(s)</div>}
          </div>
          <div style={{marginTop:14,padding:"10px 12px",background:"#EFF6FF",borderRadius:10}}>
            <div style={{fontSize:11,color:C.txtL}}>Horas trabajadas hoy</div>
            <div style={{fontSize:22,fontWeight:700,color:C.pri}}>5h 03min</div>
            <div style={{fontSize:10,color:C.txtL}}>Jornada: 8h · Horas extra: 0h</div>
          </div>
        </Section>
      </Card>
    </div>
    <Card>
      <div style={{padding:"14px 18px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <h3 style={{fontSize:15,fontWeight:700,margin:0}}>Estado Equipo</h3>
        <div style={{display:"flex",gap:6}}><Badge color="green">{emps.filter(e=>e.checkedIn).length} fichados</Badge><Badge color="red">{emps.filter(e=>!e.checkedIn&&e.status==="active").length} sin fichar</Badge><Badge color="yellow">{emps.filter(e=>e.status==="vacation").length} vacaciones</Badge><Badge color="gray">{emps.filter(e=>e.status==="sick").length} baja</Badge></div>
      </div>
      <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Empleado</TH><TH>Depto</TH><TH>Estado</TH><TH>Entrada</TH><TH>Ubicación</TH><TH>Dispositivo</TH><TH>Horas</TH></tr></thead>
        <tbody>{emps.map(e=><tr key={e.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD><div style={{display:"flex",alignItems:"center",gap:8}}><Av ini={e.avatar} sz={30}/><div><div style={{fontSize:13,fontWeight:600}}>{e.name}</div><div style={{fontSize:10,color:C.txtL}}>{e.role}</div></div></div></TD><TD>{e.dept}</TD><TD><Badge color={e.checkedIn?"green":e.status==="vacation"?"yellow":e.status==="sick"?"red":"gray"}>{e.checkedIn?"Fichado":e.status==="vacation"?"Vacaciones":e.status==="sick"?"Baja":"Sin fichar"}</Badge></TD><TD style={{fontVariantNumeric:"tabular-nums"}}>{e.checkedIn?`08:0${e.id}`:"-"}</TD><TD style={{fontSize:11,color:C.txtL}}>{e.loc}</TD><TD style={{fontSize:11}}>{e.deviceId?<><Smartphone size={12}/> <span style={{color:C.ok}}>✓</span></>:"-"}</TD><TD style={{fontWeight:600}}>{e.checkedIn?`${4+e.id%3}h ${10+e.id*7%50}m`:"-"}</TD></tr>)}</tbody>
      </table></div>
    </Card>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: EMPLOYEES (full CRUD)
   ═══════════════════════════════════════════════ */
const EmployeesPage = ({emps,setEmps,positions}) => {
  const [f,setF]=useState("all");
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",role:"",dept:"Taller",phone:"",email:"",status:"active"});
  const filtered=f==="all"?emps:emps.filter(e=>e.status===f);
  const addEmp=()=>{
    if(!form.name)return;
    setEmps(p=>[...p,{id:Date.now(),name:form.name,role:form.role,dept:form.dept,status:form.status,avatar:form.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(),checkedIn:false,loc:"Sin asignar",phone:form.phone,email:form.email,positionId:null,deviceId:null,deviceLocked:false}]);
    setForm({name:"",role:"",dept:"Taller",phone:"",email:"",status:"active"});
    setModal(false);
  };
  const delEmp=(id)=>{if(confirm("¿Eliminar empleado?"))setEmps(p=>p.filter(e=>e.id!==id))};

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
      <div style={{display:"flex",alignItems:"center",gap:6,flex:1,padding:"8px 12px",background:"#fff",borderRadius:10,border:"1px solid #E5E7EB"}}><Search size={16} color={C.txtL}/><input placeholder="Buscar empleado..." style={{border:"none",outline:"none",flex:1,fontSize:13,background:"transparent"}}/></div>
      {["all","active","vacation","sick"].map(s=><Btn key={s} primary={f===s} onClick={()=>setF(s)} small>{s==="all"?`Todos (${emps.length})`:s==="active"?"Activos":s==="vacation"?"Vacaciones":"Baja"}</Btn>)}
      <Btn primary icon={Plus} onClick={()=>setModal(true)}>Nuevo Empleado</Btn>
    </div>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Users} label="Total" value={emps.length} color={C.info}/>
      <SC icon={CheckCircle} label="Activos" value={emps.filter(e=>e.status==="active").length} color={C.ok}/>
      <SC icon={Calendar} label="Vacaciones" value={emps.filter(e=>e.status==="vacation").length} color={C.warn}/>
      <SC icon={Heart} label="Bajas" value={emps.filter(e=>e.status==="sick").length} color={C.err}/>
    </div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Empleado</TH><TH>Puesto</TH><TH>Depto</TH><TH>Estado</TH><TH>Teléfono</TH><TH>Email</TH><TH>Dispositivo</TH><TH>Acciones</TH></tr></thead>
      <tbody>{filtered.map(e=><tr key={e.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD><div style={{display:"flex",alignItems:"center",gap:8}}><Av ini={e.avatar} sz={32}/><div style={{fontSize:13,fontWeight:600}}>{e.name}</div></div></TD><TD>{e.role}</TD><TD>{e.dept}</TD><TD><Badge color={e.status==="active"?"green":e.status==="vacation"?"yellow":"red"}>{e.status==="active"?"Activo":e.status==="vacation"?"Vacaciones":"Baja"}</Badge></TD><TD style={{fontSize:12,color:C.txtL}}>{e.phone}</TD><TD style={{fontSize:11,color:C.txtL}}>{e.email}</TD><TD style={{fontSize:11}}>{e.deviceId||"-"}</TD><TD><div style={{display:"flex",gap:4}}><Btn small icon={Eye} onClick={()=>alert(`${e.name}\n${e.role} · ${e.dept}\nTel: ${e.phone}\nEmail: ${e.email}\nEstado: ${e.status}\nDispositivo: ${e.deviceId||"Sin vincular"}`)}/><Btn small icon={Trash2} danger onClick={()=>delEmp(e.id)}/></div></TD></tr>)}</tbody>
    </table></div></Card>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nuevo Empleado">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Nombre completo" value={form.name} onChange={v=>setForm(p=>({...p,name:v}))} style={{gridColumn:"1/3"}}/>
        <Input label="Puesto" value={form.role} onChange={v=>setForm(p=>({...p,role:v}))}/>
        <Select label="Departamento" value={form.dept} onChange={v=>setForm(p=>({...p,dept:v}))} options={["Taller","Logística","Admin","Mantenimiento","Finanzas"].map(d=>({value:d,label:d}))}/>
        <Input label="Teléfono" value={form.phone} onChange={v=>setForm(p=>({...p,phone:v}))}/>
        <Input label="Email" value={form.email} onChange={v=>setForm(p=>({...p,email:v}))}/>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={addEmp}>Guardar</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: TASKS (full CRUD + complete)
   ═══════════════════════════════════════════════ */
const TasksPage = ({tasks,setTasks,emps}) => {
  const [tab,setTab]=useState("all");
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({title:"",desc:"",assigneeId:"",priority:"medium",due:"",sector:"core"});
  const filtered=tab==="all"?tasks:tasks.filter(t=>t.status===tab);
  const pc={urgent:"red",high:"orange",medium:"yellow",low:"gray"};
  const sl={pending:"Pendiente",in_progress:"En Progreso",completed:"Completada"};
  const sc={pending:"yellow",in_progress:"blue",completed:"green"};
  const complete=(id)=>setTasks(p=>p.map(t=>t.id===id?{...t,status:"completed"}:t));
  const addTask=()=>{
    if(!form.title)return;
    const emp=emps.find(e=>e.id===+form.assigneeId);
    setTasks(p=>[...p,{id:Date.now(),title:form.title,desc:form.desc,assignee:emp?.name||"Sin asignar",assigneeId:+form.assigneeId,priority:form.priority,status:"pending",due:form.due,sector:form.sector}]);
    setForm({title:"",desc:"",assigneeId:"",priority:"medium",due:"",sector:"core"});
    setModal(false);
  };
  const del=(id)=>setTasks(p=>p.filter(t=>t.id!==id));

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={ClipboardList} label="Total" value={tasks.length} color={C.info}/><SC icon={Clock} label="En Progreso" value={tasks.filter(t=>t.status==="in_progress").length} color={C.warn}/><SC icon={CheckCircle} label="Completadas" value={tasks.filter(t=>t.status==="completed").length} color={C.ok}/><SC icon={AlertTriangle} label="Urgentes" value={tasks.filter(t=>t.priority==="urgent").length} color={C.err}/>
    </div>
    <div style={{display:"flex",gap:6,marginBottom:14}}>
      {["all","pending","in_progress","completed"].map(s=><Btn key={s} primary={tab===s} small onClick={()=>setTab(s)}>{s==="all"?"Todas":sl[s]}</Btn>)}
      <div style={{flex:1}}/><Btn primary small icon={Plus} onClick={()=>setModal(true)}>Nueva Tarea</Btn>
    </div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Tarea</TH><TH>Asignada</TH><TH>Prioridad</TH><TH>Estado</TH><TH>Fecha Límite</TH><TH>Acciones</TH></tr></thead>
      <tbody>{filtered.map(t=><tr key={t.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{maxWidth:240}}><div style={{fontWeight:600}}>{t.title}</div><div style={{fontSize:10,color:C.txtL}}>{t.desc}</div></TD><TD>{t.assignee}</TD><TD><Badge color={pc[t.priority]}>{t.priority}</Badge></TD><TD><Badge color={sc[t.status]}>{sl[t.status]}</Badge></TD><TD>{t.due}</TD><TD><div style={{display:"flex",gap:4}}>{t.status!=="completed"&&<Btn small icon={Check} onClick={()=>complete(t.id)}>✓</Btn>}<Btn small icon={Trash2} danger onClick={()=>del(t.id)}/></div></TD></tr>)}</tbody>
    </table></div></Card>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nueva Tarea">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Título" value={form.title} onChange={v=>setForm(p=>({...p,title:v}))} style={{gridColumn:"1/3"}}/>
        <Input label="Descripción" value={form.desc} onChange={v=>setForm(p=>({...p,desc:v}))} style={{gridColumn:"1/3"}}/>
        <Select label="Asignar a" value={form.assigneeId} onChange={v=>setForm(p=>({...p,assigneeId:v}))} options={[{value:"",label:"Seleccionar..."},...emps.map(e=>({value:String(e.id),label:e.name}))]}/>
        <Select label="Prioridad" value={form.priority} onChange={v=>setForm(p=>({...p,priority:v}))} options={["urgent","high","medium","low"].map(p=>({value:p,label:p}))}/>
        <Input label="Fecha límite" value={form.due} onChange={v=>setForm(p=>({...p,due:v}))} type="date"/>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={addTask}>Crear</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: SHIFTS (Turnos Partidos)
   ═══════════════════════════════════════════════ */
const ShiftsPage = ({emps}) => {
  const [shifts,setShifts]=useState(emps.filter(e=>e.status==="active").map(e=>({userId:e.id,name:e.name,entM:"08:00",salM:"13:00",entT:"15:00",salT:"19:00",extras:0})));
  const calc=(s)=>{const hM=(parseInt(s.salM)-parseInt(s.entM));const hT=(parseInt(s.salT)-parseInt(s.entT));const total=hM+hT;return Math.max(0,total-8)};
  const update=(i,field,val)=>setShifts(p=>p.map((s,j)=>j===i?{...s,[field]:val}:s));

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={RefreshCw} label="Turnos Activos" value={shifts.length} color={C.info}/><SC icon={Clock} label="Turno Mañana" value="08:00-13:00" color={C.ok}/><SC icon={Clock} label="Turno Tarde" value="15:00-19:00" color={C.warn}/><SC icon={TrendingUp} label="Horas Extra Hoy" value={`${shifts.reduce((a,s)=>a+calc(s),0)}h`} color={C.err}/>
    </div>
    <Card><div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>Gestión de Turnos Partidos — Mañana / Tarde</h3></div>
      <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Empleado</TH><TH>Entrada Mañana</TH><TH>Salida Mañana</TH><TH>Entrada Tarde</TH><TH>Salida Tarde</TH><TH>H. Extras</TH></tr></thead>
        <tbody>{shifts.map((s,i)=><tr key={s.userId} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontWeight:600}}>{s.name}</TD>{["entM","salM","entT","salT"].map(f=><TD key={f}><input type="time" value={s[f]} onChange={e=>update(i,f,e.target.value)} style={{padding:"4px 8px",borderRadius:6,border:"1px solid #E5E7EB",fontSize:13}}/></TD>)}<TD><Badge color={calc(s)>0?"red":"green"}>{calc(s)}h</Badge></TD></tr>)}</tbody>
      </table></div>
    </Card>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: HOLIDAYS & SPECIAL DAYS
   ═══════════════════════════════════════════════ */
const HolidaysPage = ({holidays,setHolidays}) => {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",date:"",type:"holiday",recurring:false});
  const add=()=>{if(!form.name||!form.date)return;setHolidays(p=>[...p,{id:Date.now(),...form,all:true}]);setForm({name:"",date:"",type:"holiday",recurring:false});setModal(false)};
  const del=(id)=>setHolidays(p=>p.filter(h=>h.id!==id));
  const types={holiday:"Festivo",vacation:"Vacaciones",sick_leave:"Baja",personal_day:"Personal",rest_day:"Descanso",no_work:"No laboral"};

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>Festivos y Días Especiales</h3><Btn primary icon={Plus} onClick={()=>setModal(true)}>Nuevo</Btn></div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Nombre</TH><TH>Fecha</TH><TH>Tipo</TH><TH>Recurrente</TH><TH>Aplica a</TH><TH>Acciones</TH></tr></thead>
      <tbody>{holidays.map(h=><tr key={h.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontWeight:600}}>{h.name}</TD><TD>{h.date}</TD><TD><Badge color={h.type==="holiday"?"blue":h.type==="vacation"?"green":"yellow"}>{types[h.type]||h.type}</Badge></TD><TD>{h.recurring?"Sí":"No"}</TD><TD>{h.all?"Todos":"Específicos"}</TD><TD><Btn small icon={Trash2} danger onClick={()=>del(h.id)}/></TD></tr>)}</tbody>
    </table></div></Card>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nuevo Día Especial">
      <Input label="Nombre" value={form.name} onChange={v=>setForm(p=>({...p,name:v}))}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
        <Input label="Fecha" value={form.date} onChange={v=>setForm(p=>({...p,date:v}))} type="date"/>
        <Select label="Tipo" value={form.type} onChange={v=>setForm(p=>({...p,type:v}))} options={Object.entries(types).map(([v,l])=>({value:v,label:l}))}/>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={add}>Guardar</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: VEHICLES (full CRUD)
   ═══════════════════════════════════════════════ */
const VehiclesPage = ({vehs,setVehs,emps}) => {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",plate:"",type:"Turismo"});
  const sl={available:"Disponible",in_use:"En uso",maintenance:"Mantenimiento"};
  const sc={available:"green",in_use:"blue",maintenance:"yellow"};
  const add=()=>{if(!form.name)return;setVehs(p=>[...p,{id:Date.now(),name:form.name,plate:form.plate,type:form.type,status:"available",userId:null,km:0,nextITV:"",insurance:""}]);setForm({name:"",plate:"",type:"Turismo"});setModal(false)};
  const assign=(vid,uid)=>setVehs(p=>p.map(v=>v.id===vid?{...v,userId:uid?+uid:null,status:uid?"in_use":"available"}:v));

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Car} label="Total" value={vehs.length} color={C.info}/><SC icon={CheckCircle} label="Disponibles" value={vehs.filter(v=>v.status==="available").length} color={C.ok}/><SC icon={Truck} label="En Uso" value={vehs.filter(v=>v.status==="in_use").length} color={C.warn}/><SC icon={Wrench} label="Mant." value={vehs.filter(v=>v.status==="maintenance").length} color={C.err}/>
    </div>
    <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}><Btn primary icon={Plus} onClick={()=>setModal(true)}>Nuevo Vehículo</Btn></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:14}}>
      {vehs.map(v=><Card key={v.id} style={{transition:"all .15s"}}><div style={{padding:"14px 18px",borderBottom:"1px solid #F3F4F6",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:38,height:38,borderRadius:9,background:"#F0F4F8",display:"flex",alignItems:"center",justifyContent:"center"}}><Car size={18} color={C.priL}/></div><div><div style={{fontSize:14,fontWeight:700}}>{v.name}</div><div style={{fontSize:11,color:C.txtL}}>{v.plate} · {v.type}</div></div></div><Badge color={sc[v.status]}>{sl[v.status]}</Badge></div>
        <div style={{padding:"12px 18px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><div style={{fontSize:10,color:C.txtL}}>Conductor</div><Select value={v.userId||""} onChange={uid=>assign(v.id,uid)} options={[{value:"",label:"Sin asignar"},...emps.filter(e=>e.status==="active").map(e=>({value:String(e.id),label:e.name}))]}/></div>
          <div><div style={{fontSize:10,color:C.txtL}}>Kilómetros</div><div style={{fontSize:13,fontWeight:600}}>{v.km.toLocaleString()} km</div></div>
          <div><div style={{fontSize:10,color:C.txtL}}>Próxima ITV</div><div style={{fontSize:12,fontWeight:600}}>{v.nextITV||"-"}</div></div>
          <div><div style={{fontSize:10,color:C.txtL}}>Seguro</div><div style={{fontSize:12,fontWeight:600}}>{v.insurance||"-"}</div></div>
        </div>
      </Card>)}
    </div>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nuevo Vehículo">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Nombre" value={form.name} onChange={v=>setForm(p=>({...p,name:v}))}/><Input label="Matrícula" value={form.plate} onChange={v=>setForm(p=>({...p,plate:v}))}/><Select label="Tipo" value={form.type} onChange={v=>setForm(p=>({...p,type:v}))} options={["Turismo","Furgoneta","Furgón","Pick-up","Camión"].map(t=>({value:t,label:t}))}/></div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={add}>Guardar</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: TOOLS (full CRUD with QR)
   ═══════════════════════════════════════════════ */
const ToolsPage = ({tools,setTools,emps}) => {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",cat:"Manual",serial:""});
  const sl={available:"Disponible",in_use:"En uso",maintenance:"Mant.",lost:"Perdida"};
  const sc={available:"green",in_use:"blue",maintenance:"yellow",lost:"red"};
  const add=()=>{if(!form.name)return;setTools(p=>[...p,{id:Date.now(),name:form.name,cat:form.cat,serial:form.serial,status:"available",userId:null,condition:"good",qr:`QR${Date.now()}`}]);setForm({name:"",cat:"Manual",serial:""});setModal(false)};
  const assign=(tid,uid)=>setTools(p=>p.map(t=>t.id===tid?{...t,userId:uid?+uid:null,status:uid?"in_use":"available"}:t));

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Wrench} label="Total" value={tools.length} color={C.info}/><SC icon={CheckCircle} label="Disponibles" value={tools.filter(t=>t.status==="available").length} color={C.ok}/><SC icon={Users} label="En Uso" value={tools.filter(t=>t.status==="in_use").length} color={C.warn}/><SC icon={Shield} label="EPIs" value={tools.filter(t=>t.cat==="EPI").length} color={C.err}/>
    </div>
    <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}><Btn primary icon={Plus} onClick={()=>setModal(true)}>Nueva Herramienta</Btn></div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Herramienta</TH><TH>Categoría</TH><TH>Serial</TH><TH>QR</TH><TH>Estado</TH><TH>Asignada a</TH><TH>Condición</TH></tr></thead>
      <tbody>{tools.map(t=><tr key={t.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontWeight:600}}>{t.name}</TD><TD><Badge color={t.cat==="EPI"?"red":"gray"}>{t.cat}</Badge></TD><TD style={{fontSize:11,color:C.txtL}}>{t.serial}</TD><TD style={{fontSize:11}}>{t.qr}</TD><TD><Badge color={sc[t.status]}>{sl[t.status]}</Badge></TD><TD><Select value={t.userId||""} onChange={uid=>assign(t.id,uid)} options={[{value:"",label:"Sin asignar"},...emps.filter(e=>e.status==="active").map(e=>({value:String(e.id),label:e.name}))]}/></TD><TD><Badge color={t.condition==="excellent"?"green":t.condition==="good"?"blue":"yellow"}>{t.condition}</Badge></TD></tr>)}</tbody>
    </table></div></Card>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nueva Herramienta">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Nombre" value={form.name} onChange={v=>setForm(p=>({...p,name:v}))}/><Select label="Categoría" value={form.cat} onChange={v=>setForm(p=>({...p,cat:v}))} options={["Manual","Eléctrica","Neumática","Medición","Taller","EPI"].map(c=>({value:c,label:c}))}/><Input label="Nº Serie" value={form.serial} onChange={v=>setForm(p=>({...p,serial:v}))}/></div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={add}>Guardar</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: POSITIONS
   ═══════════════════════════════════════════════ */
const PositionsPage = ({positions,setPositions,emps}) => {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({name:"",dept:"Taller",salary:"",reqs:""});
  const add=()=>{if(!form.name)return;setPositions(p=>[...p,{id:Date.now(),name:form.name,dept:form.dept,salary:+form.salary||0,reqs:form.reqs.split(",").map(r=>r.trim()).filter(Boolean)}]);setForm({name:"",dept:"Taller",salary:"",reqs:""});setModal(false)};

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>Puestos de Trabajo</h3><Btn primary icon={Plus} onClick={()=>setModal(true)}>Nuevo Puesto</Btn></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
      {positions.map(p=><Card key={p.id} style={{padding:18}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><h4 style={{fontSize:15,fontWeight:700,margin:0}}>{p.name}</h4><Badge color="blue">{p.dept}</Badge></div>
        <div style={{fontSize:13,color:C.txtL,marginBottom:8}}>Salario base: <strong style={{color:C.ok}}>€{p.salary.toLocaleString()}/mes</strong></div>
        <div style={{fontSize:11,color:C.txtL,marginBottom:6}}>Requisitos:</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:4}}>{p.reqs.map((r,i)=><Badge key={i} color="gray" sz="xs">{r}</Badge>)}</div>
        <div style={{marginTop:8,fontSize:12,color:C.priL,fontWeight:600}}>{emps.filter(e=>e.positionId===p.id).length} empleado(s) asignados</div>
      </Card>)}
    </div>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nuevo Puesto">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Nombre del puesto" value={form.name} onChange={v=>setForm(p=>({...p,name:v}))}/><Select label="Departamento" value={form.dept} onChange={v=>setForm(p=>({...p,dept:v}))} options={["Taller","Logística","Admin","Mantenimiento","Finanzas"].map(d=>({value:d,label:d}))}/><Input label="Salario base (€)" value={form.salary} onChange={v=>setForm(p=>({...p,salary:v}))} type="number"/><Input label="Requisitos (separados por coma)" value={form.reqs} onChange={v=>setForm(p=>({...p,reqs:v}))}/></div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={add}>Guardar</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: DELIVERIES (double confirmation)
   ═══════════════════════════════════════════════ */
const DeliveriesPage = ({deliveries,setDeliveries}) => {
  const confirm=(id,who)=>setDeliveries(p=>p.map(d=>d.id===id?{...d,[who]:true}:d));
  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>Entregas y Devoluciones</h3><Btn primary icon={Plus} onClick={()=>alert("En la versión completa se abrirá el formulario de nueva entrega con selección de recurso, tipo y doble confirmación.")}>Nueva Entrega</Btn></div>
    <div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Package} label="Total" value={deliveries.length} color={C.info}/><SC icon={CheckCircle} label="Confirmadas" value={deliveries.filter(d=>d.fromConf&&d.toConf).length} color={C.ok}/><SC icon={AlertCircle} label="Pendientes" value={deliveries.filter(d=>!d.fromConf||!d.toConf).length} color={C.warn}/>
    </div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Recurso</TH><TH>Tipo</TH><TH>Acción</TH><TH>De</TH><TH>Para</TH><TH>Conf. Entregador</TH><TH>Conf. Receptor</TH><TH>Fecha</TH></tr></thead>
      <tbody>{deliveries.map(d=><tr key={d.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontWeight:600}}>{d.resourceName}</TD><TD><Badge color={d.type==="vehicle"?"blue":"gray"}>{d.type}</Badge></TD><TD><Badge color={d.action==="delivery"?"green":"orange"}>{d.action==="delivery"?"Entrega":"Devolución"}</Badge></TD><TD>{d.from}</TD><TD>{d.to}</TD><TD>{d.fromConf?<Badge color="green">✓ Confirmado</Badge>:<Btn small primary onClick={()=>confirm(d.id,"fromConf")}>Confirmar</Btn>}</TD><TD>{d.toConf?<Badge color="green">✓ Confirmado</Badge>:<Btn small primary onClick={()=>confirm(d.id,"toConf")}>Confirmar</Btn>}</TD><TD style={{fontSize:12}}>{d.date}</TD></tr>)}</tbody>
    </table></div></Card>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: DEVICES (assign/lock/unlock)
   ═══════════════════════════════════════════════ */
const DevicesPage = ({emps,setEmps}) => {
  const lock=(id)=>setEmps(p=>p.map(e=>e.id===id?{...e,deviceLocked:!e.deviceLocked}:e));
  const unlink=(id)=>setEmps(p=>p.map(e=>e.id===id?{...e,deviceId:null}:e));
  const assignDev=(id,dev)=>setEmps(p=>p.map(e=>e.id===id?{...e,deviceId:dev||null}:e));

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <h3 style={{fontSize:17,fontWeight:700,margin:"0 0 16px"}}>Gestión de Dispositivos</h3>
    <p style={{fontSize:13,color:C.txtL,margin:"0 0 16px"}}>Cada trabajador solo puede tener 1 dispositivo asociado. Solo el jefe puede desvincular o bloquear dispositivos.</p>
    <div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Smartphone} label="Vinculados" value={emps.filter(e=>e.deviceId).length} color={C.ok}/><SC icon={Lock} label="Bloqueados" value={emps.filter(e=>e.deviceLocked).length} color={C.err}/><SC icon={Unlock} label="Activos" value={emps.filter(e=>e.deviceId&&!e.deviceLocked).length} color={C.info}/>
    </div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Empleado</TH><TH>Dispositivo</TH><TH>Estado</TH><TH>Acciones</TH></tr></thead>
      <tbody>{emps.map(e=><tr key={e.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD><div style={{display:"flex",alignItems:"center",gap:8}}><Av ini={e.avatar} sz={30}/><div style={{fontSize:13,fontWeight:600}}>{e.name}</div></div></TD><TD>{e.deviceId?<div style={{display:"flex",alignItems:"center",gap:6}}><Smartphone size={14} color={C.priL}/><span style={{fontSize:12}}>{e.deviceId}</span></div>:<input placeholder="Asignar ID dispositivo..." onBlur={ev=>assignDev(e.id,ev.target.value)} style={{padding:"4px 8px",borderRadius:6,border:"1px solid #E5E7EB",fontSize:12,width:180}}/>}</TD><TD>{!e.deviceId?<Badge color="gray">Sin vincular</Badge>:e.deviceLocked?<Badge color="red">🔒 Bloqueado</Badge>:<Badge color="green">✓ Activo</Badge>}</TD><TD><div style={{display:"flex",gap:4}}>{e.deviceId&&<Btn small icon={e.deviceLocked?Unlock:Lock} onClick={()=>lock(e.id)}>{e.deviceLocked?"Desbloquear":"Bloquear"}</Btn>}{e.deviceId&&<Btn small danger icon={X} onClick={()=>unlink(e.id)}>Desvincular</Btn>}</div></TD></tr>)}</tbody>
    </table></div></Card>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: REMINDERS & ALARMS
   ═══════════════════════════════════════════════ */
const RemindersPage = ({reminders,setReminders,emps}) => {
  const [modal,setModal]=useState(false);
  const [form,setForm]=useState({userId:"",type:"time_entry",title:"",time:"",channels:["push"]});
  const add=()=>{if(!form.title)return;setReminders(p=>[...p,{id:Date.now(),userId:+form.userId,type:form.type,title:form.title,time:form.time,recurring:false,channels:form.channels,status:"active"}]);setModal(false)};
  const del=(id)=>setReminders(p=>p.filter(r=>r.id!==id));
  const types={time_entry:"Fichaje",task:"Tarea",maintenance:"Mantenimiento",expiry:"Caducidad"};

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>Recordatorios y Alarmas</h3><Btn primary icon={Plus} onClick={()=>setModal(true)}>Nuevo</Btn></div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Título</TH><TH>Empleado</TH><TH>Tipo</TH><TH>Hora/Fecha</TH><TH>Canales</TH><TH>Estado</TH><TH>Acc.</TH></tr></thead>
      <tbody>{reminders.map(r=>{const emp=emps.find(e=>e.id===r.userId);return <tr key={r.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontWeight:600}}>{r.title}</TD><TD>{emp?.name||"-"}</TD><TD><Badge color="blue">{types[r.type]||r.type}</Badge></TD><TD style={{fontSize:12}}>{r.time}</TD><TD>{r.channels.map(c=><Badge key={c} color="gray" sz="xs">{c}</Badge>)}</TD><TD><Badge color={r.status==="active"?"green":"yellow"}>{r.status}</Badge></TD><TD><Btn small danger icon={Trash2} onClick={()=>del(r.id)}/></TD></tr>})}</tbody>
    </table></div></Card>
    <Modal open={modal} onClose={()=>setModal(false)} title="Nuevo Recordatorio">
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Input label="Título" value={form.title} onChange={v=>setForm(p=>({...p,title:v}))} style={{gridColumn:"1/3"}}/>
        <Select label="Empleado" value={form.userId} onChange={v=>setForm(p=>({...p,userId:v}))} options={[{value:"",label:"Seleccionar"},...emps.map(e=>({value:String(e.id),label:e.name}))]}/>
        <Select label="Tipo" value={form.type} onChange={v=>setForm(p=>({...p,type:v}))} options={Object.entries(types).map(([v,l])=>({value:v,label:l}))}/>
        <Input label="Hora/Fecha" value={form.time} onChange={v=>setForm(p=>({...p,time:v}))}/>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:16}}><Btn onClick={()=>setModal(false)}>Cancelar</Btn><Btn primary icon={Save} onClick={add}>Guardar</Btn></div>
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGES: Calendar, Payroll, Chat, Reports,
   Maps, History, Sectors, Audit, Settings, Landing
   ═══════════════════════════════════════════════ */
const CalendarPage = ({holidays}) => {
  const dn=new Date(2026,2,0).getDate();const fd=new Date(2026,1,1).getDay();
  const evts={2:"📋 Reunión",5:"🏖️ Vacaciones",11:"⚡ Hoy",14:"❤️ San Valentín",15:"📄 Nóminas",20:"🎓 PRL",25:"🔧 ITV",28:"🎉 Día Andalucía"};
  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <Card style={{padding:20}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{fontSize:18,fontWeight:700,margin:0}}>Febrero 2026</h3><div style={{display:"flex",gap:6}}><Btn small onClick={()=>alert("Navegación de meses disponible en versión completa")}>← Anterior</Btn><Btn small primary onClick={()=>{}}>Hoy</Btn><Btn small onClick={()=>alert("Navegación de meses disponible en versión completa")}>Siguiente →</Btn></div></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:1,background:"#E5E7EB",borderRadius:10,overflow:"hidden"}}>
        {["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(d=><div key={d} style={{background:"#F9FAFB",padding:8,textAlign:"center",fontSize:11,fontWeight:600,color:C.txtL}}>{d}</div>)}
        {Array.from({length:(fd+6)%7},(_,i)=><div key={`e${i}`} style={{background:"#FAFBFC",padding:8,minHeight:70}}/>)}
        {Array.from({length:dn},(_,i)=>{const d=i+1;const today=d===11;const ev=evts[d];return <div key={d} style={{background:today?"#EFF6FF":"#fff",padding:"6px 8px",minHeight:70}}><div style={{fontSize:13,fontWeight:today?700:500,color:today?"#fff":C.txt,width:today?26:"auto",height:today?26:"auto",borderRadius:"50%",background:today?C.priL:"transparent",display:today?"flex":"block",alignItems:"center",justifyContent:"center",marginBottom:3}}>{d}</div>{ev&&<div style={{fontSize:9,background:today?"#DBEAFE":"#F9FAFB",padding:"2px 5px",borderRadius:4}}>{ev}</div>}</div>})}
      </div>
    </Card>
    <div className="rg2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:16}}>
      <Card style={{padding:16}}><h4 style={{fontSize:14,fontWeight:600,margin:"0 0 10px"}}>🔔 Festivos Empresa</h4>{holidays.map(h=><div key={h.id} style={{padding:"5px 0",borderBottom:"1px solid #F9FAFB",fontSize:12}}><strong>{h.name}</strong> — {h.date}</div>)}</Card>
      <Card style={{padding:16}}><h4 style={{fontSize:14,fontWeight:600,margin:"0 0 10px"}}>🏖️ Ausencias</h4>{[{n:"Laura Fernández",t:"Vacaciones",d:"5-12 Feb"},{n:"Miguel Á. Ruiz",t:"Baja",d:"9 Feb - ?"}].map((a,i)=><div key={i} style={{padding:"5px 0",borderBottom:"1px solid #F9FAFB"}}><div style={{fontSize:12,fontWeight:600}}>{a.n}</div><div style={{fontSize:11,color:C.txtL}}>{a.t} · {a.d}</div></div>)}</Card>
    </div>
  </div>;
};

const PayrollPage = ({emps}) => {
  const data=emps.filter(e=>e.status!=="sick").map((e,i)=>({...e,base:1800+i*200,ot:Math.floor(Math.random()*300),bonus:i%3===0?150:0,irpf:15+i,ss:6.35,net:Math.round((1800+i*200)*.7935+Math.random()*200),st:i<3?"sent":i<5?"draft":"pending"}));
  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={FileText} label="Nóminas Feb" value={data.length} color={C.info}/><SC icon={CheckCircle} label="Enviadas" value={data.filter(d=>d.st==="sent").length} color={C.ok}/><SC icon={Clock} label="Borrador" value={data.filter(d=>d.st==="draft").length} color={C.warn}/><SC icon={DollarSign} label="Coste Total" value={`€${Math.round(data.reduce((a,d)=>a+d.net,0)).toLocaleString()}`} color={C.priL}/>
    </div>
    <Card><div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>Nóminas — Febrero 2026</h3><div style={{display:"flex",gap:6}}><Btn small icon={Download} onClick={()=>alert("Exportando nóminas febrero... (demo)")}>Exportar</Btn><Btn small primary onClick={()=>alert("Generando todas las nóminas... (demo)")}>Generar Todas</Btn></div></div>
      <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Empleado</TH><TH>Base</TH><TH>H.Extra</TH><TH>Bonus</TH><TH>IRPF</TH><TH>SS</TH><TH>Neto</TH><TH>Estado</TH></tr></thead>
        <tbody>{data.map(p=><tr key={p.id} style={{borderBottom:"1px solid #F3F4F6"}}><TD><div style={{display:"flex",alignItems:"center",gap:6}}><Av ini={p.avatar} sz={28}/><span style={{fontSize:13,fontWeight:600}}>{p.name}</span></div></TD><TD style={{fontVariantNumeric:"tabular-nums"}}>€{p.base}</TD><TD style={{fontVariantNumeric:"tabular-nums"}}>€{p.ot}</TD><TD>{p.bonus>0?`€${p.bonus}`:"-"}</TD><TD>{p.irpf}%</TD><TD>{p.ss}%</TD><TD style={{fontWeight:700,color:C.ok}}>€{p.net}</TD><TD><Badge color={p.st==="sent"?"green":p.st==="draft"?"yellow":"gray"}>{p.st==="sent"?"Enviada":p.st==="draft"?"Borrador":"Pendiente"}</Badge></TD></tr>)}</tbody>
      </table></div>
    </Card>
  </div>;
};

const ChatPage = () => {
  const [msgs,setMsgs]=useState([{id:1,s:"María García",a:"MG",t:"Ford Transit necesita cambio de aceite urgente",tm:"08:15",me:false},{id:2,s:"Admin",a:"AD",t:"Entendido, ¿para esta tarde?",tm:"08:18",me:true},{id:3,s:"María García",a:"MG",t:"Sí, a las 15:00. Necesito filtro WL7424",tm:"08:20",me:false},{id:4,s:"Carlos Rodríguez",a:"CR",t:"Ruta MA-201 corte km 34, desvío por MA-203",tm:"08:25",me:false}]);
  const [nw,setNw]=useState("");
  const send=()=>{if(!nw.trim())return;setMsgs(p=>[...p,{id:Date.now(),s:"Admin",a:"AD",t:nw,tm:new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}),me:true}]);setNw("")};
  return <div className="mob-pad" style={{padding:"20px 24px",display:"flex",gap:16,height:"calc(100vh - 130px)",flexDirection:"row"}}>
    <Card style={{width:240,display:"flex",flexDirection:"column",flexShrink:0}} className="hide-mob">
      <div style={{padding:14,borderBottom:"1px solid #E5E7EB"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>Chat</h3></div>
      <div style={{flex:1,overflowY:"auto"}}>{initEmployees().slice(0,6).map((e,i)=><div key={e.id} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 14px",cursor:"pointer",background:i===0?"#EFF6FF":"transparent",borderBottom:"1px solid #F9FAFB"}}><Av ini={e.avatar} sz={30}/><div style={{flex:1}}><div style={{fontSize:12,fontWeight:600}}>{e.name.split(" ").slice(0,2).join(" ")}</div><div style={{fontSize:10,color:C.txtL}}>{e.role}</div></div></div>)}</div>
    </Card>
    <Card style={{flex:1,display:"flex",flexDirection:"column"}}>
      <div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB",display:"flex",alignItems:"center",gap:8}}><Av ini="MG" sz={30}/><div><div style={{fontSize:13,fontWeight:600}}>María García</div><div style={{fontSize:10,color:C.ok}}>● En línea</div></div></div>
      <div style={{flex:1,padding:14,overflowY:"auto",background:"#FAFBFC",display:"flex",flexDirection:"column",gap:10}}>
        {msgs.map(m=><div key={m.id} style={{display:"flex",justifyContent:m.me?"flex-end":"flex-start"}}><div style={{maxWidth:"65%",padding:"9px 12px",borderRadius:12,background:m.me?C.priL:"#fff",color:m.me?"#fff":C.txt,border:m.me?"none":"1px solid #E5E7EB",borderTopRightRadius:m.me?3:12,borderTopLeftRadius:m.me?12:3}}><div style={{fontSize:12,lineHeight:1.4}}>{m.t}</div><div style={{fontSize:9,opacity:.5,marginTop:3,textAlign:m.me?"right":"left"}}>{m.tm}</div></div></div>)}
      </div>
      <div style={{padding:"10px 14px",borderTop:"1px solid #E5E7EB",display:"flex",gap:8}}>
        <input value={nw} onChange={e=>setNw(e.target.value)} placeholder="Mensaje..." style={{flex:1,padding:"9px 12px",borderRadius:10,border:"1px solid #E5E7EB",fontSize:13,outline:"none"}} onKeyDown={e=>{if(e.key==="Enter")send()}}/>
        <Btn primary icon={Send} onClick={send}>Enviar</Btn>
      </div>
    </Card>
  </div>;
};

const ReportsPage = () => {
  const d=[{m:"Sep",a:94,p:87,x:320},{m:"Oct",a:96,p:89,x:280},{m:"Nov",a:93,p:91,x:350},{m:"Dic",a:88,p:85,x:190},{m:"Ene",a:95,p:92,x:310},{m:"Feb",a:92,p:88,x:245}];
  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={TrendingUp} label="Asistencia" value="93.2%" change="+1.2%" up color={C.ok}/><SC icon={BarChart3} label="Productividad" value="88.7%" change="+3.5%" up color={C.info}/><SC icon={Clock} label="H. Extra Mes" value="245h" color={C.warn}/><SC icon={Award} label="NPS" value="4.2/5" up change="+0.3" color="#7C3AED"/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
      <Card style={{padding:20}}><Section title="Asistencia y Productividad"><ResponsiveContainer width="100%" height={220}><LineChart data={d}><CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="m" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><YAxis domain={[80,100]} tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><Tooltip/><Legend/><Line type="monotone" dataKey="a" stroke={C.ok} strokeWidth={2} name="Asistencia" dot={{r:3}}/><Line type="monotone" dataKey="p" stroke={C.info} strokeWidth={2} name="Productividad" dot={{r:3}}/></LineChart></ResponsiveContainer></Section></Card>
      <Card style={{padding:20}}><Section title="Horas Extra por Mes"><ResponsiveContainer width="100%" height={220}><BarChart data={d}><CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="m" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><YAxis tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="x" fill={C.acc} radius={[6,6,0,0]} name="H. Extra"/></BarChart></ResponsiveContainer></Section></Card>
    </div>
    <Card style={{padding:20}}><Section title="Informes Disponibles"><div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>{[{t:"Registro Jornada",d:"RD 8/2019",i:Clock,c:C.info},{t:"Absentismo",d:"Por departamento",i:AlertTriangle,c:C.warn},{t:"Nóminas",d:"IRPF y SS",i:FileText,c:C.ok},{t:"Horas Extra",d:"Por empleado",i:TrendingUp,c:C.acc},{t:"Auditoría RGPD",d:"Protección datos",i:Shield,c:"#7C3AED"},{t:"Predictivo IA",d:"Tendencias",i:Star,c:C.priL}].map((r,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:12,background:"#F9FAFB",borderRadius:10,cursor:"pointer"}}><div style={{width:36,height:36,borderRadius:8,background:`${r.c}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><r.i size={16} color={r.c}/></div><div style={{flex:1}}><div style={{fontSize:12,fontWeight:600}}>{r.t}</div><div style={{fontSize:10,color:C.txtL}}>{r.d}</div></div><Download size={14} color={C.txtL}/></div>)}</div></Section></Card>
  </div>;
};

const MapsPage = () => <div style={{padding:"20px 24px"}}><Card style={{padding:20}}><Section title="Mapa de Fichajes — Geolocalización"><div style={{background:"linear-gradient(135deg,#E0E7FF,#DBEAFE)",borderRadius:12,height:400,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}><div style={{textAlign:"center"}}><MapPin size={48} color={C.priL}/><h3 style={{fontSize:18,fontWeight:700,margin:"12px 0 4px"}}>Mapa Interactivo</h3><p style={{fontSize:13,color:C.txtL}}>Ubicaciones de fichaje en tiempo real</p><p style={{fontSize:11,color:C.txtL}}>Taller Almería: 36.8381° N, 2.4597° W — Radio 50m</p></div>{[{t:"María G.",x:"30%",y:"40%"},{t:"Pedro S.",x:"32%",y:"38%"},{t:"Carlos R.",x:"60%",y:"55%"},{t:"Javier L.",x:"75%",y:"30%"},{t:"Isabel T.",x:"45%",y:"65%"}].map((p,i)=><div key={i} style={{position:"absolute",left:p.x,top:p.y}}><div style={{width:28,height:28,borderRadius:"50%",background:C.priL,border:"3px solid #fff",boxShadow:"0 2px 8px rgba(0,0,0,.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontSize:8,fontWeight:700}}>{p.t.split(" ")[0][0]}{p.t.split(" ")[1]?.[0]||""}</span></div><div style={{background:"#fff",padding:"2px 6px",borderRadius:4,fontSize:9,fontWeight:600,marginTop:2,textAlign:"center",boxShadow:"0 1px 4px rgba(0,0,0,.1)"}}>{p.t}</div></div>)}</div></Section></Card></div>;

const HistoryPage = () => {
  const years=[2022,2023,2024,2025,2026];const [yr,setYr]=useState(2026);
  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:8}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>Historial 5 Años</h3><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{years.map(y=><Btn key={y} small primary={yr===y} onClick={()=>setYr(y)}>{y}</Btn>)}<Btn small icon={Download} onClick={()=>alert(`Exportando registros de ${yr}... (demo)`)}>Exportar</Btn></div></div>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={History} label="Año" value={yr} color={C.info}/><SC icon={Clock} label="Fichajes" value={yr===2026?"1,240":"14,880"} color={C.ok}/><SC icon={Users} label="Empleados" value={yr===2026?"48":"42"} color={C.warn}/><SC icon={FileText} label="Nóminas" value={yr===2026?"96":"504"} color={C.priL}/>
    </div>
    <Card><div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>Registros {yr}</h3></div>
      <div style={{padding:16}}><div style={{display:"flex",gap:8,marginBottom:12}}><Input placeholder="Buscar en historial..." style={{flex:1}}/><Select options={["Todos","Fichajes","Nóminas","Tareas","Entregas"].map(o=>({value:o.toLowerCase(),label:o}))}/><Btn small icon={Search} onClick={()=>alert("Buscando... (demo)")}>Buscar</Btn><Btn small icon={Download} onClick={()=>alert("Exportando CSV... (demo)")}>CSV</Btn></div>
        <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Fecha</TH><TH>Empleado</TH><TH>Tipo</TH><TH>Detalle</TH><TH>Estado</TH></tr></thead>
          <tbody>{Array.from({length:10},(_,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:12}}>{yr}-{String(2-Math.floor(i/5)).padStart(2,"0")}-{String(11-i%5).padStart(2,"0")}</TD><TD style={{fontSize:12}}>Empleado {i+1}</TD><TD><Badge color={i%3===0?"blue":i%3===1?"green":"yellow"}>{i%3===0?"Fichaje":i%3===1?"Nómina":"Tarea"}</Badge></TD><TD style={{fontSize:11,color:C.txtL}}>Registro #{yr}{String(i+1).padStart(4,"0")}</TD><TD><Badge color="green">✓</Badge></TD></tr>)}</tbody>
        </table>
      </div>
      </div>
    </Card>
  </div>;
};

const SectorsPage = ({go}) => <div style={{padding:"20px 24px"}}>
  <div style={{background:`linear-gradient(135deg,${C.pri},${C.priL})`,borderRadius:16,padding:28,color:"#fff",marginBottom:20}}><h2 style={{fontSize:22,fontWeight:700,margin:"0 0 6px"}}>13 Módulos Sectoriales</h2><p style={{fontSize:13,opacity:.7,margin:0}}>401 módulos totales · 500+ endpoints API · Cumplimiento normativo UE</p></div>
  <div className="rg-sect3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{SECTORS.map(s=><div key={s.id} onClick={()=>go(`sector-${s.id}`)} style={{background:"#fff",borderRadius:14,border:"1px solid #E5E7EB",padding:20,cursor:"pointer",transition:"all .15s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=s.color;e.currentTarget.style.transform="translateY(-2px)"}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#E5E7EB";e.currentTarget.style.transform=""}}><span style={{fontSize:32}}>{s.icon}</span><div style={{display:"flex",alignItems:"center",gap:6,margin:"8px 0 4px"}}><h3 style={{fontSize:16,fontWeight:700,margin:0}}>{s.name}</h3>{s.badge&&<Badge color={s.badge==="Popular"?"orange":"purple"} sz="xs">{s.badge}</Badge>}</div><p style={{fontSize:12,color:C.txtL,margin:0}}>{s.desc} · {s.m} módulos</p></div>)}</div>
</div>;

const SectorDetail = ({id,go}) => {
  const s=SECTORS.find(x=>x.id===id)||SECTORS[0];
  const modules=SECTOR_MODULES[id]||[];
  const pricing=SECTOR_PRICING[id]||{base:12,perModule:1.5};
  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{background:`linear-gradient(135deg,${s.color}dd,${s.color}88)`,borderRadius:16,padding:28,color:"#fff",marginBottom:20,position:"relative",overflow:"hidden"}}><div style={{position:"absolute",top:-50,right:-20,fontSize:100,opacity:.1}}>{s.icon}</div><span style={{fontSize:40}}>{s.icon}</span><h2 style={{fontSize:24,fontWeight:800,margin:"6px 0 4px"}}>{s.name}</h2><p style={{fontSize:14,opacity:.8,margin:0}}>{s.desc} — {modules.length} módulos reales desarrollados</p><div style={{marginTop:12,display:"flex",gap:8}}><Badge color="green">{modules.length} módulos</Badge><Badge color="blue">Desde €{pricing.base}/emp/mes</Badge>{id==="agrocontrol"&&<button onClick={()=>go("agrocontrol")} style={{padding:"6px 16px",borderRadius:99,border:"2px solid #fff",background:"rgba(255,255,255,.2)",color:"#fff",cursor:"pointer",fontSize:12,fontWeight:700}}>🚀 Abrir Módulo Completo</button>}</div></div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <Card style={{padding:20}}><Section title={`Todos los ${modules.length} Módulos de ${s.name}`}><div className="rg-mod2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>{modules.map((m,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 12px",background:i%2===0?"#F9FAFB":"#fff",borderRadius:8,border:"1px solid #F3F4F6"}}><CheckCircle size={13} color={s.color}/><span style={{fontSize:12,fontWeight:500}}>{m}</span></div>)}</div></Section></Card>
      <div>
        <Card style={{padding:20,marginBottom:14}}><Section title="Pricing Sectorial">
          <div style={{textAlign:"center",padding:"12px 0"}}><div style={{fontSize:11,color:C.txtL}}>CORE (sin módulos sectoriales)</div><div style={{fontSize:28,fontWeight:800,color:C.pri}}>€9<span style={{fontSize:13,fontWeight:500}}>/emp/mes</span></div></div>
          <div style={{height:1,background:"#E5E7EB",margin:"8px 0"}}/>
          <div style={{textAlign:"center",padding:"12px 0"}}><div style={{fontSize:11,color:C.txtL}}>SECTOR {s.name.toUpperCase()}</div><div style={{fontSize:28,fontWeight:800,color:s.color}}>€{pricing.base}<span style={{fontSize:13,fontWeight:500}}>/emp/mes</span></div><div style={{fontSize:11,color:C.txtL}}>Base + todos los módulos incluidos</div></div>
          <div style={{height:1,background:"#E5E7EB",margin:"8px 0"}}/>
          <div style={{textAlign:"center",padding:"12px 0"}}><div style={{fontSize:11,color:C.txtL}}>MÓDULOS À LA CARTE</div><div style={{fontSize:22,fontWeight:800,color:C.acc}}>€{pricing.perModule}<span style={{fontSize:13,fontWeight:500}}>/módulo/mes</span></div></div>
        </Section></Card>
        <Card style={{padding:20}}><Section title="KPI Sectorial"><ResponsiveContainer width="100%" height={180}><LineChart data={[{m:"Sep",v:72},{m:"Oct",v:78},{m:"Nov",v:85},{m:"Dic",v:82},{m:"Ene",v:91},{m:"Feb",v:88}]}><CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="m" tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><YAxis domain={[60,100]} tick={{fontSize:11,fill:"#94A3B8"}} axisLine={false} tickLine={false}/><Tooltip/><Line type="monotone" dataKey="v" stroke={s.color} strokeWidth={2} dot={{fill:s.color,r:3}}/></LineChart></ResponsiveContainer></Section></Card>
      </div>
    </div>
  </div>;
};

/* ═══════════════════════════════════════════════
   SECTOR COMPLETO: AGROCONTROL — Agricultura Almería
   ═══════════════════════════════════════════════ */
const AGRO_PARCELAS=[
  {id:"P-001",name:"Invernadero Norte A",tipo:"Invernadero Raspa y Amagado",superficie:"1.2 ha",cultivo:"Tomate RAF",estado:"Producción",siembra:"15/09/2025",cosechaPrev:"15/02/2026",kg:32400,riego:"Goteo automatizado",temp:"24°C",hum:"68%"},
  {id:"P-002",name:"Invernadero Norte B",tipo:"Invernadero Multitúnel",superficie:"0.8 ha",cultivo:"Pimiento California",estado:"Producción",siembra:"01/08/2025",cosechaPrev:"20/01/2026",kg:18200,riego:"Goteo + nebulización",temp:"22°C",hum:"72%"},
  {id:"P-003",name:"Invernadero Sur 1",tipo:"Invernadero Parral",superficie:"1.5 ha",cultivo:"Pepino Almería",estado:"Cosechando",siembra:"20/07/2025",cosechaPrev:"En curso",kg:42800,riego:"Goteo automatizado",temp:"21°C",hum:"65%"},
  {id:"P-004",name:"Invernadero Sur 2",tipo:"Invernadero Raspa",superficie:"1.0 ha",cultivo:"Calabacín",estado:"Preparación",siembra:"Pendiente",cosechaPrev:"-",kg:0,riego:"No activo",temp:"18°C",hum:"55%"},
  {id:"P-005",name:"Finca Campo Abierto",tipo:"Aire libre",superficie:"3.2 ha",cultivo:"Sandía Negra",estado:"Reposo invernal",siembra:"Mar 2026",cosechaPrev:"Jun 2026",kg:0,riego:"Aspersión",temp:"14°C",hum:"45%"},
  {id:"P-006",name:"Invernadero Este",tipo:"Invernadero Multitúnel",superficie:"0.9 ha",cultivo:"Berenjena",estado:"Producción",siembra:"10/08/2025",cosechaPrev:"28/02/2026",kg:15600,riego:"Goteo",temp:"23°C",hum:"70%"},
];
const AGRO_CUADERNO=[
  {id:"CC-0041",fecha:"11/02/2026",parcela:"P-001",tipo:"Tratamiento",desc:"Aplicación Bacillus thuringiensis — Tuta absoluta",operario:"Ahmed B.",producto:"Bt kurstaki 32%",dosis:"1.5 L/ha",plazo:0,firma:true},
  {id:"CC-0040",fecha:"10/02/2026",parcela:"P-003",tipo:"Cosecha",desc:"Recolección pepino — 2,400 kg, calibre 14-18cm",operario:"Equipo Cosecha A",producto:"-",dosis:"-",plazo:null,firma:true},
  {id:"CC-0039",fecha:"10/02/2026",parcela:"P-002",tipo:"Riego",desc:"Fertirriego: N-P-K 12-4-28 + microelementos",operario:"Sistema automático",producto:"Hakaphos Rojo",dosis:"2.5 kg/1000L",plazo:null,firma:true},
  {id:"CC-0038",fecha:"09/02/2026",parcela:"P-001",tipo:"Tratamiento",desc:"Control biológico — suelta Nesidiocoris tenuis",operario:"María G.",producto:"Nesibug (Koppert)",dosis:"4 ind/m²",plazo:0,firma:true},
  {id:"CC-0037",fecha:"09/02/2026",parcela:"P-006",tipo:"Inspección",desc:"Monitoreo trampas cromáticas — sin incidencias",operario:"Pedro S.",producto:"-",dosis:"-",plazo:null,firma:true},
  {id:"CC-0036",fecha:"08/02/2026",parcela:"P-003",tipo:"Cosecha",desc:"Recolección pepino — 3,100 kg, calibre 12-16cm",operario:"Equipo Cosecha A",producto:"-",dosis:"-",plazo:null,firma:true},
  {id:"CC-0035",fecha:"08/02/2026",parcela:"P-002",tipo:"Poda",desc:"Deshojado basal pimiento — ventilación zona inferior",operario:"Equipo Mant. B",producto:"-",dosis:"-",plazo:null,firma:true},
  {id:"CC-0034",fecha:"07/02/2026",parcela:"P-001",tipo:"Tratamiento",desc:"Azufre micronizado — prevención oídio",operario:"Carlos R.",producto:"Azumo Flow",dosis:"4 mL/L",plazo:1,firma:true},
];
const AGRO_JORNALEROS=[
  {id:"J-001",nombre:"Ahmed Benmoussa",nac:"🇲🇦",tipo:"Fijo discontinuo",parcela:"P-001",tarea:"Recolección",hEntrada:"06:00",hSalida:"14:00",jornal:58.20,dias:22,estado:"Activo"},
  {id:"J-002",nombre:"Fatima Ouahbi",nac:"🇲🇦",tipo:"Fijo discontinuo",parcela:"P-003",tarea:"Recolección",hEntrada:"06:00",hSalida:"14:00",jornal:58.20,dias:22,estado:"Activo"},
  {id:"J-003",nombre:"Ion Popescu",nac:"🇷🇴",tipo:"Temporal",parcela:"P-002",tarea:"Poda y entutorado",hEntrada:"07:00",hSalida:"15:00",jornal:55.80,dias:18,estado:"Activo"},
  {id:"J-004",nombre:"Mamadou Diallo",nac:"🇸🇳",tipo:"Fijo discontinuo",parcela:"P-001",tarea:"Tratamientos",hEntrada:"06:30",hSalida:"13:30",jornal:60.50,dias:22,estado:"Activo"},
  {id:"J-005",nombre:"María García López",nac:"🇪🇸",tipo:"Fijo",parcela:"General",tarea:"Encargada nave",hEntrada:"07:00",hSalida:"15:00",jornal:72.00,dias:22,estado:"Activo"},
  {id:"J-006",nombre:"Vasile Munteanu",nac:"🇷🇴",tipo:"Temporal",parcela:"P-003",tarea:"Recolección",hEntrada:"06:00",hSalida:"14:00",jornal:55.80,dias:15,estado:"Activo"},
  {id:"J-007",nombre:"Abdou Sow",nac:"🇸🇳",tipo:"Temporal",parcela:"P-006",tarea:"Mantenimiento",hEntrada:"07:00",hSalida:"14:00",jornal:55.80,dias:12,estado:"Baja médica"},
  {id:"J-008",nombre:"Pedro Sánchez Ruiz",nac:"🇪🇸",tipo:"Fijo",parcela:"General",tarea:"Tractorista",hEntrada:"06:30",hSalida:"14:30",jornal:68.00,dias:22,estado:"Activo"},
];
const AGRO_COSECHAS=[
  {fecha:"11/02/2026",parcela:"P-001",cultivo:"Tomate RAF",kg:1850,calibre:"G/GG",calidad:"Extra",destino:"CASI Almería",precio:2.85,operarios:4},
  {fecha:"11/02/2026",parcela:"P-003",cultivo:"Pepino",kg:2400,calibre:"14-18cm",calidad:"Primera",destino:"Unica Group",precio:0.65,operarios:3},
  {fecha:"10/02/2026",parcela:"P-002",cultivo:"Pimiento California",kg:1200,calibre:"GG",calidad:"Extra",destino:"Agrupaejido",precio:1.45,operarios:3},
  {fecha:"10/02/2026",parcela:"P-006",cultivo:"Berenjena",kg:980,calibre:"Mediano",calidad:"Primera",destino:"Mercado local",precio:0.85,operarios:2},
  {fecha:"09/02/2026",parcela:"P-001",cultivo:"Tomate RAF",kg:2100,calibre:"G",calidad:"Extra",destino:"CASI Almería",precio:2.90,operarios:4},
  {fecha:"09/02/2026",parcela:"P-003",cultivo:"Pepino",kg:3100,calibre:"12-16cm",calidad:"Primera",destino:"Unica Group",precio:0.62,operarios:4},
  {fecha:"08/02/2026",parcela:"P-001",cultivo:"Tomate RAF",kg:1650,calibre:"GG",calidad:"Extra",destino:"Export Francia",precio:3.20,operarios:4},
  {fecha:"08/02/2026",parcela:"P-002",cultivo:"Pimiento California",kg:1400,calibre:"G/GG",calidad:"Extra",destino:"Agrupaejido",precio:1.50,operarios:3},
];

const AgroControlPage = ({go}) => {
  const [tab,setTab]=useState("dashboard");
  const [parcelaView,setParcelaView]=useState(null);
  const tabs=[
    {id:"dashboard",l:"Dashboard",i:Home},
    {id:"parcelas",l:"Parcelas",i:MapPin},
    {id:"cuaderno",l:"Cuaderno Campo",i:ClipboardList},
    {id:"jornales",l:"Jornales",i:Users},
    {id:"cosecha",l:"Cosecha",i:Package},
    {id:"riego",l:"Riego y Fertil.",i:Zap},
    {id:"planificacion",l:"Planificación",i:Calendar},
    {id:"tratamientos",l:"Tratamientos",i:Shield},
    {id:"iot",l:"Sensores/IoT",i:Wifi},
    {id:"postcosecha",l:"Post-Cosecha",i:Layers},
    {id:"comercial",l:"Comercialización",i:TrendingUp},
    {id:"economia",l:"Economía",i:DollarSign},
    {id:"certificaciones",l:"Certificaciones",i:Award},
    {id:"prl",l:"PRL y Convenio",i:AlertTriangle},
    {id:"maquinaria",l:"Maquinaria",i:Wrench},
    {id:"trazabilidad",l:"Trazabilidad",i:FileCheck},
  ];
  const AG="#16A34A";

  const AgroDash=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={MapPin} label="Parcelas Activas" value="6" color={AG}/><SC icon={Package} label="Kg Hoy" value="4,250" color="#EAB308"/><SC icon={Users} label="Jornaleros" value={`${AGRO_JORNALEROS.filter(j=>j.estado==="Activo").length}/${AGRO_JORNALEROS.length}`} color={C.info}/><SC icon={DollarSign} label="€ Hoy (est.)" value={`€${(1850*2.85+2400*0.65).toFixed(0)}`} color={C.acc}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:16}}>
      <Card style={{padding:20}}><Section title="📊 Producción Semanal (kg)"><ResponsiveContainer width="100%" height={220}><BarChart data={[{d:"Lun",tomate:1800,pepino:2200,pimiento:900},{d:"Mar",tomate:2100,pepino:2600,pimiento:1100},{d:"Mié",tomate:1950,pepino:2400,pimiento:1000},{d:"Jue",tomate:2300,pepino:3100,pimiento:1200},{d:"Vie",tomate:1850,pepino:2400,pimiento:1200},{d:"Sáb",tomate:1200,pepino:1500,pimiento:800}]}><CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="d" tick={{fontSize:11}} axisLine={false}/><YAxis tick={{fontSize:10}} axisLine={false}/><Tooltip/><Bar dataKey="tomate" fill="#EF4444" radius={[4,4,0,0]} name="Tomate RAF"/><Bar dataKey="pepino" fill="#22C55E" radius={[4,4,0,0]} name="Pepino"/><Bar dataKey="pimiento" fill="#F59E0B" radius={[4,4,0,0]} name="Pimiento"/></BarChart></ResponsiveContainer></Section></Card>
      <div>
        <Card style={{padding:16,marginBottom:12}}><Section title="🌤️ Clima Hoy — El Ejido">
          <div style={{textAlign:"center",padding:"8px 0"}}><div style={{fontSize:36,fontWeight:800,color:C.pri}}>18°C</div><div style={{fontSize:12,color:C.txtL}}>Soleado · Viento 12 km/h SE</div></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginTop:8}}>{[{l:"Máx/Mín",v:"22°/11°"},{l:"Humedad",v:"58%"},{l:"Radiación",v:"680 W/m²"},{l:"Previsión",v:"☀️ 5 días"}].map((x,i)=><div key={i} style={{padding:"6px 8px",background:"#F0FDF4",borderRadius:6,textAlign:"center"}}><div style={{fontSize:9,color:C.txtL}}>{x.l}</div><div style={{fontSize:13,fontWeight:700,color:AG}}>{x.v}</div></div>)}</div>
        </Section></Card>
        <Card style={{padding:16}}><Section title="⚠️ Alertas">
          {[{t:"Tuta absoluta — P-001",c:"orange",d:"Nivel 2/5 — trampas"},{t:"Riego P-004 desactivado",c:"red",d:"Parcela en preparación"},{t:"GlobalGAP auditoría 28/Feb",c:"blue",d:"Documentación lista al 85%"}].map((a,i)=><div key={i} style={{padding:"8px 10px",background:`${a.c==="orange"?"#FFF7ED":a.c==="red"?"#FEF2F2":"#EFF6FF"}`,borderRadius:8,marginBottom:6,borderLeft:`3px solid ${a.c==="orange"?"#F97316":a.c==="red"?"#EF4444":"#3B82F6"}`}}><div style={{fontSize:12,fontWeight:600}}>{a.t}</div><div style={{fontSize:10,color:C.txtL}}>{a.d}</div></div>)}
        </Section></Card>
      </div>
    </div>
    <Card style={{padding:16}}><Section title="🌱 Estado Parcelas"><div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
      {AGRO_PARCELAS.map(p=><div key={p.id} onClick={()=>{setParcelaView(p.id);setTab("parcelas")}} style={{padding:14,borderRadius:12,border:"1px solid #E5E7EB",cursor:"pointer",background:p.estado==="Producción"?"#F0FDF4":p.estado==="Cosechando"?"#FFF7ED":"#F9FAFB",transition:"all .12s"}} onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,fontWeight:700}}>{p.name}</span><Badge color={p.estado==="Producción"?"green":p.estado==="Cosechando"?"orange":"gray"} sz="xs">{p.estado}</Badge></div>
        <div style={{fontSize:11,color:C.txtL,marginTop:4}}>{p.cultivo} · {p.superficie}</div>
        <div style={{display:"flex",gap:10,marginTop:8,fontSize:10,color:C.txtL}}><span>🌡️ {p.temp}</span><span>💧 {p.hum}</span>{p.kg>0&&<span style={{fontWeight:600,color:AG}}>📦 {p.kg.toLocaleString()} kg</span>}</div>
      </div>)}
    </div></Section></Card>
  </>;

  const ParcelasTab=()=><>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>🌿 Parcelas e Invernaderos</h3><div style={{display:"flex",gap:6}}><Badge color="green">{AGRO_PARCELAS.filter(p=>p.estado==="Producción").length} en producción</Badge><Badge color="blue">{AGRO_PARCELAS.reduce((s,p)=>s+parseFloat(p.superficie),0).toFixed(1)} ha total</Badge></div></div>
    {AGRO_PARCELAS.map(p=><Card key={p.id} style={{padding:16,marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div><div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:15,fontWeight:700}}>{p.name}</span><Badge color={p.estado==="Producción"?"green":p.estado==="Cosechando"?"orange":"gray"}>{p.estado}</Badge></div>
          <div style={{fontSize:12,color:C.txtL,marginTop:2}}>{p.tipo} · {p.superficie} · {p.id}</div></div>
        <div style={{textAlign:"right"}}><div style={{fontSize:11,color:C.txtL}}>Riego</div><div style={{fontSize:12,fontWeight:600}}>{p.riego}</div></div>
      </div>
      <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginTop:12}}>
        {[{l:"Cultivo",v:p.cultivo,c:AG},{l:"Siembra",v:p.siembra,c:C.info},{l:"Cosecha prev.",v:p.cosechaPrev,c:C.acc},{l:"Kg acumulados",v:p.kg>0?p.kg.toLocaleString()+"kg":"—",c:p.kg>0?"#EAB308":C.txtL}].map((x,i)=><div key={i} style={{padding:"8px 10px",background:"#FAFBFC",borderRadius:8,textAlign:"center"}}><div style={{fontSize:9,color:C.txtL,textTransform:"uppercase"}}>{x.l}</div><div style={{fontSize:13,fontWeight:700,color:x.c}}>{x.v}</div></div>)}
      </div>
      <div style={{display:"flex",gap:8,marginTop:10,fontSize:10}}><span>🌡️ Temp: {p.temp}</span><span>💧 Humedad: {p.hum}</span></div>
    </Card>)}
  </>;

  const CuadernoTab=()=><>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div><h3 style={{fontSize:17,fontWeight:700,margin:0}}>📔 Cuaderno de Campo Digital</h3><p style={{fontSize:12,color:C.txtL,margin:"2px 0 0"}}>Obligatorio RD 1311/2012 · Registro de todas las operaciones</p></div><div style={{display:"flex",gap:6}}><Btn small primary icon={Plus} onClick={()=>alert("Nuevo registro en cuaderno de campo (demo)")}>Nuevo Registro</Btn><Btn small icon={Download} onClick={()=>alert("Exportando cuaderno de campo PDF para inspección (demo)")}>Exportar PDF</Btn></div></div>
    <Card><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>ID</TH><TH>Fecha</TH><TH>Parcela</TH><TH>Tipo</TH><TH>Descripción</TH><TH>Operario</TH><TH>Producto</TH><TH>Dosis</TH><TH>Plazo Seg.</TH><TH>Firma</TH></tr></thead>
      <tbody>{AGRO_CUADERNO.map((c,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:10,fontVariantNumeric:"tabular-nums"}}>{c.id}</TD><TD style={{fontSize:11}}>{c.fecha}</TD><TD><Badge color="green" sz="xs">{c.parcela}</Badge></TD><TD><Badge color={c.tipo==="Tratamiento"?"orange":c.tipo==="Cosecha"?"green":c.tipo==="Riego"?"blue":c.tipo==="Poda"?"purple":"gray"} sz="xs">{c.tipo}</Badge></TD><TD style={{fontSize:11,maxWidth:220}}>{c.desc}</TD><TD style={{fontSize:11}}>{c.operario}</TD><TD style={{fontSize:10}}>{c.producto}</TD><TD style={{fontSize:10}}>{c.dosis}</TD><TD style={{fontSize:10,textAlign:"center"}}>{c.plazo!==null?c.plazo+"d":"—"}</TD><TD style={{textAlign:"center"}}>{c.firma?<CheckCircle size={14} color={C.ok}/>:"—"}</TD></tr>)}</tbody>
    </table></div></Card>
  </>;

  const JornalesTab=()=>{
    const activos=AGRO_JORNALEROS.filter(j=>j.estado==="Activo");
    const totalJornales=activos.reduce((s,j)=>s+j.jornal*j.dias,0);
    return <>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Users} label="Jornaleros Activos" value={activos.length} color={AG}/><SC icon={Clock} label="Horas/Día Media" value="7.5h" color={C.info}/><SC icon={DollarSign} label="Nómina Mensual" value={`€${(totalJornales).toLocaleString()}`} color={C.acc}/><SC icon={FileText} label="Convenio" value="Campo Almería" color={C.priL}/>
    </div>
    <Card><div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>👷 Jornaleros y Peones — Campaña 2025/26</h3><div style={{display:"flex",gap:6}}><Btn small primary icon={Plus} onClick={()=>alert("Alta nuevo jornalero (demo)")}>Alta Jornalero</Btn><Btn small icon={Download} onClick={()=>alert("Exportando listado TC2 Seg. Social (demo)")}>TC2</Btn></div></div>
      <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>ID</TH><TH>Nombre</TH><TH>Nac.</TH><TH>Contrato</TH><TH>Parcela</TH><TH>Tarea</TH><TH>Horario</TH><TH>Jornal €</TH><TH>Días/Mes</TH><TH>Bruto €</TH><TH>Estado</TH></tr></thead>
        <tbody>{AGRO_JORNALEROS.map((j,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:10}}>{j.id}</TD><TD style={{fontSize:12,fontWeight:500}}>{j.nombre}</TD><TD style={{fontSize:16,textAlign:"center"}}>{j.nac}</TD><TD><Badge color={j.tipo==="Fijo"?"green":j.tipo==="Fijo discontinuo"?"blue":"yellow"} sz="xs">{j.tipo}</Badge></TD><TD style={{fontSize:11}}>{j.parcela}</TD><TD style={{fontSize:11}}>{j.tarea}</TD><TD style={{fontSize:10,fontVariantNumeric:"tabular-nums"}}>{j.hEntrada}-{j.hSalida}</TD><TD style={{fontSize:11,fontWeight:600}}>€{j.jornal}</TD><TD style={{fontSize:11,textAlign:"center"}}>{j.dias}</TD><TD style={{fontSize:11,fontWeight:700,color:C.pri}}>€{(j.jornal*j.dias).toFixed(0)}</TD><TD><Badge color={j.estado==="Activo"?"green":"red"} sz="xs">{j.estado}</Badge></TD></tr>)}</tbody>
      </table></div>
    </Card>
    <Card style={{padding:16,marginTop:12}}><Section title="📊 Distribución por Nacionalidad y Tipo de Contrato"><div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <ResponsiveContainer width="100%" height={200}><PieChart><Pie data={[{name:"🇲🇦 Marruecos",value:2},{name:"🇷🇴 Rumanía",value:2},{name:"🇸🇳 Senegal",value:2},{name:"🇪🇸 España",value:2}]} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({name,value})=>`${name}: ${value}`}>{[AG,"#3B82F6","#F59E0B","#EF4444"].map((c,i)=><Cell key={i} fill={c}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer>
      <ResponsiveContainer width="100%" height={200}><BarChart data={[{t:"Fijo",n:2},{t:"Fijo disc.",n:3},{t:"Temporal",n:3}]} layout="vertical"><CartesianGrid strokeDasharray="3 3"/><XAxis type="number" tick={{fontSize:11}}/><YAxis dataKey="t" type="category" tick={{fontSize:11}} width={70}/><Tooltip/><Bar dataKey="n" fill={AG} radius={[0,4,4,0]} name="Trabajadores"/></BarChart></ResponsiveContainer>
    </div></Section></Card>
  </>;};

  const CosechaTab=()=>{
    const totalKg=AGRO_COSECHAS.reduce((s,c)=>s+c.kg,0);
    const totalEur=AGRO_COSECHAS.reduce((s,c)=>s+c.kg*c.precio,0);
    return <>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Package} label="Kg Semana" value={totalKg.toLocaleString()} color={AG}/><SC icon={DollarSign} label="€ Semana" value={`€${totalEur.toFixed(0)}`} color={C.acc}/><SC icon={Star} label="% Extra" value={`${Math.round(AGRO_COSECHAS.filter(c=>c.calidad==="Extra").length/AGRO_COSECHAS.length*100)}%`} color="#EAB308"/><SC icon={Briefcase} label="Destinos" value={[...new Set(AGRO_COSECHAS.map(c=>c.destino))].length} color={C.info}/>
    </div>
    <Card><div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB",display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>📦 Registro de Cosechas</h3><Btn small primary icon={Plus} onClick={()=>alert("Registrar nueva cosecha (demo)")}>Nueva Cosecha</Btn></div>
      <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Fecha</TH><TH>Parcela</TH><TH>Cultivo</TH><TH>Kg</TH><TH>Calibre</TH><TH>Calidad</TH><TH>Destino</TH><TH>€/kg</TH><TH>Total €</TH><TH>Ops.</TH></tr></thead>
        <tbody>{AGRO_COSECHAS.map((c,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:11}}>{c.fecha}</TD><TD><Badge color="green" sz="xs">{c.parcela}</Badge></TD><TD style={{fontSize:12,fontWeight:500}}>{c.cultivo}</TD><TD style={{fontSize:12,fontWeight:700}}>{c.kg.toLocaleString()}</TD><TD style={{fontSize:11}}>{c.calibre}</TD><TD><Badge color={c.calidad==="Extra"?"green":"blue"} sz="xs">{c.calidad}</Badge></TD><TD style={{fontSize:11}}>{c.destino}</TD><TD style={{fontSize:11}}>€{c.precio}</TD><TD style={{fontSize:12,fontWeight:700,color:AG}}>€{(c.kg*c.precio).toFixed(0)}</TD><TD style={{fontSize:11,textAlign:"center"}}>{c.operarios}</TD></tr>)}</tbody>
      </table></div>
    </Card>
    <Card style={{padding:16,marginTop:12}}><Section title="📈 Precios por Cultivo (€/kg — Última Semana)"><ResponsiveContainer width="100%" height={200}><BarChart data={[{c:"Tomate RAF",min:2.85,max:3.20,med:2.98},{c:"Pimiento Cal.",min:1.45,max:1.50,med:1.48},{c:"Berenjena",min:0.85,max:0.85,med:0.85},{c:"Pepino",min:0.62,max:0.65,med:0.64}]}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="c" tick={{fontSize:10}}/><YAxis tick={{fontSize:10}} domain={[0,3.5]}/><Tooltip formatter={(v)=>`€${v}`}/><Bar dataKey="med" fill={AG} radius={[4,4,0,0]} name="Precio medio"/><Bar dataKey="max" fill="#3B82F6" radius={[4,4,0,0]} name="Máximo"/></BarChart></ResponsiveContainer></Section></Card>
  </>;};

  const TratamientosTab=()=><>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div><h3 style={{fontSize:17,fontWeight:700,margin:0}}>🛡️ Tratamientos Fitosanitarios</h3><p style={{fontSize:12,color:C.txtL,margin:"2px 0 0"}}>Registro obligatorio · Reglamento (CE) 1107/2009 · Trazabilidad completa</p></div><Btn small primary icon={Plus} onClick={()=>alert("Nuevo tratamiento fitosanitario (demo)")}>Nuevo Tratamiento</Btn></div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <Card>{AGRO_CUADERNO.filter(c=>c.tipo==="Tratamiento").map((t,i)=><div key={i} style={{padding:"14px 16px",borderBottom:"1px solid #F3F4F6"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",alignItems:"center",gap:8}}><Badge color="orange">{t.parcela}</Badge><span style={{fontSize:13,fontWeight:600}}>{t.desc}</span></div><span style={{fontSize:11,color:C.txtL}}>{t.fecha}</span></div>
        <div style={{display:"flex",gap:12,marginTop:6,fontSize:11,color:C.txtL}}><span>👤 {t.operario}</span><span>💊 {t.producto}</span><span>📏 {t.dosis}</span><span>⏱️ Plazo seg.: {t.plazo}d</span><span style={{color:C.ok}}>✅ Firmado</span></div>
      </div>)}</Card>
      <div>
        <Card style={{padding:16,marginBottom:12}}><Section title="📊 Resumen Tratamientos">
          {[{l:"Total campaña",v:"23",c:C.info},{l:"Biológicos",v:"78%",c:AG},{l:"Químicos",v:"22%",c:"#F97316"},{l:"Plazo seguridad cumplido",v:"100%",c:C.ok},{l:"Residuo Cero compatible",v:"Sí ✓",c:AG}].map((x,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12}}>{x.l}</span><span style={{fontSize:12,fontWeight:700,color:x.c}}>{x.v}</span></div>)}
        </Section></Card>
        <Card style={{padding:16}}><Section title="🏅 Certificaciones">
          {[{n:"GlobalGAP v6",s:"✅ Vigente",e:"Exp. 15/Sep/2026"},{n:"Residuo Cero — AENOR",s:"✅ Vigente",e:"Exp. 01/Mar/2027"},{n:"Producción Integrada",s:"✅ Vigente",e:"Andalucía"},{n:"GRASP (social)",s:"🔄 En proceso",e:"Auditoría Mar 2026"}].map((c,i)=><div key={i} style={{padding:"8px 0",borderBottom:"1px solid #F3F4F6"}}><div style={{fontSize:12,fontWeight:600}}>{c.n}</div><div style={{fontSize:10,color:c.s.includes("✅")?C.ok:C.acc}}>{c.s} · {c.e}</div></div>)}
        </Section></Card>
      </div>
    </div>
  </>;

  const MaquinariaTab=()=><>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><h3 style={{fontSize:17,fontWeight:700,margin:0}}>🚜 Maquinaria Agrícola</h3><Btn small primary icon={Plus} onClick={()=>alert("Alta nueva maquinaria (demo)")}>Alta Equipo</Btn></div>
    <div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
      {[{n:"Tractor New Holland T4",m:"NH-4821-ALM",h:2340,est:"Operativo",mant:"15/01/2026",comb:"Diésel · 12L/h",ubi:"Parcela P-001"},
        {n:"Pulverizador Berthoud",m:"PUL-102",h:890,est:"Operativo",mant:"20/12/2025",comb:"—",ubi:"Nave principal"},
        {n:"Carretilla Toyota 1.5T",m:"CAR-201",h:3100,est:"En mantenim.",mant:"Hoy",comb:"Eléctrica",ubi:"Taller"},
        {n:"Motobomba Riego 15CV",m:"RIG-301",h:5600,est:"Operativo",mant:"01/02/2026",comb:"Eléctrica",ubi:"Caseta riego"},
        {n:"Nebulizadora Stihl SR450",m:"NEB-401",h:420,est:"Operativo",mant:"10/02/2026",comb:"Gasolina",ubi:"Nave herramientas"},
        {n:"Remolque Basculante 6T",m:"REM-501",h:null,est:"Operativo",mant:"05/01/2026",comb:"—",ubi:"Aparcamiento"},
      ].map((m,i)=><Card key={i} style={{padding:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:14,fontWeight:700}}>{m.n}</span><Badge color={m.est==="Operativo"?"green":"orange"} sz="xs">{m.est}</Badge></div>
        <div style={{fontSize:11,color:C.txtL,marginTop:4}}>{m.m}</div>
        <div style={{display:"flex",flexDirection:"column",gap:4,marginTop:10}}>
          {m.h!==null&&<div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span>Horas</span><span style={{fontWeight:600}}>{m.h.toLocaleString()}h</span></div>}
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span>Último mant.</span><span>{m.mant}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span>Energía</span><span>{m.comb}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span>Ubicación</span><span style={{color:AG}}>{m.ubi}</span></div>
        </div>
      </Card>)}
    </div>
  </>;

  const TrazabilidadTab=()=><>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}><div><h3 style={{fontSize:17,fontWeight:700,margin:0}}>🔍 Trazabilidad — De la Semilla al Mercado</h3><p style={{fontSize:12,color:C.txtL,margin:"2px 0 0"}}>Reglamento (UE) 178/2002 · Trazabilidad completa hacia atrás y hacia adelante</p></div><Btn small icon={Search} onClick={()=>alert("Buscar lote por código (demo)")}>Buscar Lote</Btn></div>
    <Card style={{padding:20,marginBottom:16}}><Section title="📦 Ejemplo Trazabilidad: Lote TOM-RAF-20260211-001">
      <div style={{display:"flex",gap:0,alignItems:"center",justifyContent:"center",flexWrap:"wrap",padding:"16px 0"}}>
        {[{s:"🌱",t:"Semilla",d:"Var. Delizia F1\nSeminis Lote S-44821\n10/Sep/2025"},{s:"🏗️",t:"Invernadero",d:"Parcela P-001\nRaspa y Amagado\n1.2 ha"},{s:"💧",t:"Cultivo",d:"Riego goteo\nFertirrigación NPK\n154 días"},{s:"🛡️",t:"Tratamientos",d:"8 biológicos\n2 químicos\nPlazo OK ✓"},{s:"📦",t:"Cosecha",d:"11/Feb/2026\n1,850 kg\nCalibre G/GG"},{s:"✅",t:"Control",d:"Análisis residuos\nGlobalGAP ✓\nRes. Cero ✓"},{s:"🚛",t:"Destino",d:"CASI Almería\nAlbarán AL-20260211\n€2.85/kg"}].map((x,i)=><div key={i} style={{display:"flex",alignItems:"center"}}>
          <div style={{textAlign:"center",minWidth:90}}><div style={{fontSize:28}}>{x.s}</div><div style={{fontSize:11,fontWeight:700,marginTop:2}}>{x.t}</div><div style={{fontSize:9,color:C.txtL,whiteSpace:"pre-line",marginTop:2,lineHeight:1.3}}>{x.d}</div></div>
          {i<6&&<div style={{color:"#CBD5E1",fontSize:18,margin:"0 4px"}}>→</div>}
        </div>)}
      </div>
    </Section></Card>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="📊 Lotes Activos Esta Semana">
        {[{lote:"TOM-RAF-20260211-001",kg:1850,dest:"CASI",cal:"Extra"},{lote:"PEP-20260211-002",kg:2400,dest:"Unica Group",cal:"Primera"},{lote:"PIM-CAL-20260210-003",kg:1200,dest:"Agrupaejido",cal:"Extra"},{lote:"BER-20260210-004",kg:980,dest:"Mercado local",cal:"Primera"},{lote:"TOM-RAF-20260209-005",kg:2100,dest:"CASI",cal:"Extra"}].map((l,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #F3F4F6"}}><div><div style={{fontSize:12,fontWeight:600,fontFamily:"monospace"}}>{l.lote}</div><div style={{fontSize:10,color:C.txtL}}>{l.dest}</div></div><div style={{display:"flex",gap:6,alignItems:"center"}}><span style={{fontSize:12,fontWeight:600}}>{l.kg.toLocaleString()} kg</span><Badge color={l.cal==="Extra"?"green":"blue"} sz="xs">{l.cal}</Badge></div></div>)}
      </Section></Card>
      <Card style={{padding:16}}><Section title="🏅 Cumplimiento Normativo">
        {[{n:"Reg. 178/2002 — Trazabilidad general",v:"✅ 100%"},{n:"Reg. 852/2004 — Higiene alimentos",v:"✅ 100%"},{n:"Reg. 1107/2009 — Fitosanitarios",v:"✅ 100%"},{n:"RD 1311/2012 — Uso sost. plaguicidas",v:"✅ 100%"},{n:"GlobalGAP v6 — IFA Frutas y Hortalizas",v:"✅ Certificado"},{n:"Residuo Cero — AENOR",v:"✅ Certificado"},{n:"GRASP — Prácticas Sociales",v:"🔄 85%"},{n:"Huella de Carbono",v:"📊 Calculando"}].map((x,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:11}}>{x.n}</span><span style={{fontSize:11,fontWeight:600}}>{x.v}</span></div>)}
      </Section></Card>
    </div>
  </>;

  /* Módulos: Riego Inteligente + Fertilización */
  const RiegoTab=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Zap} label="Sectores Riego" value="12 activos" color="#3B82F6"/><SC icon={Clock} label="Próximo Riego" value="14:30h P-001" color={AG}/><SC icon={AlertTriangle} label="EC Media" value="2.4 dS/m" color="#EAB308"/><SC icon={TrendingUp} label="Consumo Hoy" value="18.5 m³" color={C.info}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="💧 Programación de Riego por Parcela">
        {AGRO_PARCELAS.filter(p=>p.riego!=="No activo").map((p,i)=><div key={i} style={{padding:"10px 12px",background:i%2===0?"#F0F9FF":"#fff",borderRadius:8,marginBottom:6,border:"1px solid #E0F2FE"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><span style={{fontSize:13,fontWeight:700}}>{p.name}</span><span style={{fontSize:11,color:C.txtL,marginLeft:8}}>{p.cultivo}</span></div><Badge color="blue" sz="xs">{p.riego}</Badge></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6,marginTop:8}}>
            {[{l:"Duración",v:i%2===0?"45 min":"35 min"},{l:"Freq.",v:"2x/día"},{l:"Caudal",v:`${(2+i*0.3).toFixed(1)} L/h`},{l:"EC",v:`${(2.1+i*0.2).toFixed(1)} dS/m`},{l:"pH",v:`${(5.8+i*0.1).toFixed(1)}`}].map((x,j)=><div key={j} style={{textAlign:"center"}}><div style={{fontSize:9,color:C.txtL}}>{x.l}</div><div style={{fontSize:11,fontWeight:600}}>{x.v}</div></div>)}
          </div>
        </div>)}
      </Section></Card>
      <div>
        <Card style={{padding:16,marginBottom:12}}><Section title="🧪 Fertilización — Solución Madre">
          {[{n:"Tanque A — Macronutrientes",p:"Nitrato cálcico 15.5% + Nitrato potásico",ph:"5.8",ec:"2.8"},{n:"Tanque B — Micronutrientes",p:"Sulfato magnésico + Quelatos Fe-EDDHA",ph:"4.2",ec:"1.2"},{n:"Tanque Ácido",p:"Ácido nítrico 54% — corrección pH",ph:"1.5",ec:"—"}].map((t3,i)=><div key={i} style={{padding:"10px",background:"#F0FDF4",borderRadius:8,marginBottom:6,border:"1px solid #BBF7D0"}}>
            <div style={{fontSize:12,fontWeight:700}}>{t3.n}</div>
            <div style={{fontSize:11,color:C.txtL,marginTop:2}}>{t3.p}</div>
            <div style={{display:"flex",gap:12,marginTop:4,fontSize:10}}><span>pH: <strong>{t3.ph}</strong></span><span>EC: <strong>{t3.ec}</strong></span></div>
          </div>)}
        </Section></Card>
        <Card style={{padding:16}}><Section title="📊 Consumo Semanal (m³)"><ResponsiveContainer width="100%" height={180}><BarChart data={[{d:"Lun",v:22},{d:"Mar",v:19},{d:"Mié",v:24},{d:"Jue",v:18},{d:"Vie",v:21},{d:"Sáb",v:15}]}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="d" tick={{fontSize:10}}/><YAxis tick={{fontSize:10}}/><Tooltip/><Bar dataKey="v" fill="#3B82F6" radius={[4,4,0,0]} name="m³"/></BarChart></ResponsiveContainer></Section></Card>
      </div>
    </div>
  </>;

  /* Módulos: Planificación Siembra + Previsión Cosecha */
  const PlanificacionTab=()=><>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="🌱 Planificación de Siembra — Campaña 2025/26">
        <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Parcela</TH><TH>Cultivo</TH><TH>Variedad</TH><TH>Siembra</TH><TH>Cosecha Est.</TH><TH>Kg Prev.</TH><TH>Estado</TH></tr></thead>
          <tbody>{[{p:"P-001",c:"Tomate RAF",v:"Delizia F1",s:"15/Sep/25",ce:"Feb-May/26",kg:"45,000",st:"En curso"},{p:"P-002",c:"Pimiento Cal.",v:"Magno F1",s:"01/Ago/25",ce:"Ene-May/26",kg:"28,000",st:"En curso"},{p:"P-003",c:"Pepino",v:"Strategos RZ",s:"20/Jul/25",ce:"Oct/25-Mar/26",kg:"55,000",st:"Cosechando"},{p:"P-004",c:"Calabacín",v:"Tosca F1",s:"Mar/26",ce:"May-Jul/26",kg:"22,000",st:"Pendiente"},{p:"P-005",c:"Sandía Negra",v:"Fashion F1",s:"Mar/26",ce:"Jun-Jul/26",kg:"80,000",st:"Pendiente"},{p:"P-006",c:"Berenjena",v:"Monarca F1",s:"10/Ago/25",ce:"Dic/25-Abr/26",kg:"18,000",st:"En curso"}].map((r,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD><Badge color="green" sz="xs">{r.p}</Badge></TD><TD style={{fontSize:12,fontWeight:500}}>{r.c}</TD><TD style={{fontSize:11}}>{r.v}</TD><TD style={{fontSize:11}}>{r.s}</TD><TD style={{fontSize:11}}>{r.ce}</TD><TD style={{fontSize:11,fontWeight:600}}>{r.kg}</TD><TD><Badge color={r.st==="En curso"?"green":r.st==="Cosechando"?"orange":"gray"} sz="xs">{r.st}</Badge></TD></tr>)}</tbody>
        </table></div>
      </Section></Card>
      <Card style={{padding:16}}><Section title="📈 Previsión Cosecha vs Real (toneladas)"><ResponsiveContainer width="100%" height={220}><BarChart data={[{c:"Tomate",prev:45,real:32.4},{c:"Pimiento",prev:28,real:18.2},{c:"Pepino",prev:55,real:42.8},{c:"Berenjena",prev:18,real:15.6},{c:"Calabacín",prev:22,real:0},{c:"Sandía",prev:80,real:0}]}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="c" tick={{fontSize:10}}/><YAxis tick={{fontSize:10}}/><Tooltip formatter={v=>v+"t"}/><Bar dataKey="prev" fill="#CBD5E1" radius={[4,4,0,0]} name="Previsión"/><Bar dataKey="real" fill={AG} radius={[4,4,0,0]} name="Real acumulado"/></BarChart></ResponsiveContainer>
        <div style={{marginTop:12,padding:12,background:"#FFF7ED",borderRadius:8,border:"1px solid #FED7AA"}}><div style={{fontSize:12,fontWeight:600}}>Próximas Siembras</div><div style={{fontSize:11,color:C.txtL,marginTop:4}}>Calabacín (P-004): <strong>Semana 10 — Mar 2026</strong> — Semillero reservado Clisol<br/>Sandía (P-005): <strong>Semana 12 — Mar 2026</strong> — Plantel encargado El Plantel S.L.</div></div>
      </Section></Card>
    </div>
  </>;

  /* Módulos: Meteorología + Sensores IoT + Drones Agrícolas */
  const IoTTab=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Wifi} label="Sensores Activos" value="24/26" color={AG}/><SC icon={Zap} label="Temp. Media" value="22.1°C" color="#EF4444"/><SC icon={AlertTriangle} label="Alertas IoT" value="2" color="#F59E0B"/><SC icon={Map} label="Dron Última" value="Ayer 16:30" color={C.info}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="📡 Sensores IoT en Tiempo Real">
        <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Sensor</TH><TH>Parcela</TH><TH>Tipo</TH><TH>Valor</TH><TH>Umbral</TH><TH>Estado</TH></tr></thead>
          <tbody>{[{s:"TEMP-001",p:"P-001",tp:"Temperatura",v:"24.2°C",u:"15-32°C",ok:true},{s:"HUM-001",p:"P-001",tp:"Humedad rel.",v:"68%",u:"50-80%",ok:true},{s:"EC-001",p:"P-001",tp:"EC Drenaje",v:"2.8 dS/m",u:"2.0-3.5",ok:true},{s:"TEMP-002",p:"P-002",tp:"Temperatura",v:"22.1°C",u:"15-30°C",ok:true},{s:"CO2-001",p:"P-001",tp:"CO₂",v:"420 ppm",u:"350-1000",ok:true},{s:"RAD-001",p:"Exterior",tp:"Radiación",v:"680 W/m²",u:">200",ok:true},{s:"VIENTO",p:"Exterior",tp:"Viento",v:"12 km/h",u:"<50 km/h",ok:true},{s:"HUM-S01",p:"P-003",tp:"Hum. suelo",v:"42%",u:"30-60%",ok:true},{s:"PH-001",p:"P-001",tp:"pH Drenaje",v:"6.2",u:"5.5-6.5",ok:true},{s:"TEMP-003",p:"P-003",tp:"Temperatura",v:"21.0°C",u:"15-30°C",ok:true}].map((s2,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:10,fontFamily:"monospace"}}>{s2.s}</TD><TD><Badge color="green" sz="xs">{s2.p}</Badge></TD><TD style={{fontSize:11}}>{s2.tp}</TD><TD style={{fontSize:12,fontWeight:700}}>{s2.v}</TD><TD style={{fontSize:10,color:C.txtL}}>{s2.u}</TD><TD>{s2.ok?<CheckCircle size={14} color={C.ok}/>:<AlertTriangle size={14} color="#F59E0B"/>}</TD></tr>)}</tbody>
        </table></div>
      </Section></Card>
      <div>
        <Card style={{padding:16,marginBottom:12}}><Section title="🚁 Drones Agrícolas">
          {[{n:"DJI Agras T40",st:"Operativo",ult:"10/Feb — Vuelo NDVI P-001, P-002, P-006",h:"48 horas vuelo",bat:"87%"},{n:"DJI Mavic 3M (Multiespectral)",st:"Cargando",ult:"08/Feb — Mapeo P-003 estrés hídrico",h:"32 horas vuelo",bat:"45%"}].map((d,i)=><div key={i} style={{padding:12,background:"#F0F9FF",borderRadius:8,marginBottom:8,border:"1px solid #BAE6FD"}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:13,fontWeight:700}}>{d.n}</span><Badge color={d.st==="Operativo"?"green":"yellow"} sz="xs">{d.st}</Badge></div>
            <div style={{fontSize:11,color:C.txtL,marginTop:4}}>{d.ult}</div>
            <div style={{display:"flex",gap:12,marginTop:4,fontSize:10}}><span>⏱ {d.h}</span><span>🔋 {d.bat}</span></div>
          </div>)}
        </Section></Card>
        <Card style={{padding:16}}><Section title="🌡 Temp. 24h — P-001"><ResponsiveContainer width="100%" height={150}><LineChart data={[{h:"06",t:14},{h:"08",t:17},{h:"10",t:21},{h:"12",t:25},{h:"14",t:27},{h:"16",t:24},{h:"18",t:20},{h:"20",t:17},{h:"22",t:15},{h:"00",t:13}]}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="h" tick={{fontSize:9}}/><YAxis domain={[10,30]} tick={{fontSize:9}}/><Tooltip/><Line type="monotone" dataKey="t" stroke="#EF4444" strokeWidth={2} dot={false} name="°C"/></LineChart></ResponsiveContainer></Section></Card>
      </div>
    </div>
  </>;

  /* Módulos: Almacén Agrícola + Clasificación Producto + Envasado y Etiquetado */
  const PostCosechaTab=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Package} label="Stock Nave" value="8,400 kg" color={AG}/><SC icon={Layers} label="Lotes Hoy" value="6" color={C.info}/><SC icon={Star} label="% Extra" value="72%" color="#EAB308"/><SC icon={Truck} label="Salidas Hoy" value="3 camiones" color={C.acc}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="📦 Clasificación y Almacén">
        <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Lote</TH><TH>Producto</TH><TH>Kg</TH><TH>Calibre</TH><TH>Cat.</TH><TH>Ubicación</TH><TH>T°</TH><TH>Estado</TH></tr></thead>
          <tbody>{[{l:"L-0211-01",p:"Tomate RAF",kg:1850,cal:"G/GG",cat:"Extra",ub:"Cámara 1",t:"12°C",st:"Listo"},{l:"L-0211-02",p:"Pepino",kg:2400,cal:"14-18cm",cat:"Primera",ub:"Cámara 2",t:"10°C",st:"Clasificando"},{l:"L-0210-03",p:"Pimiento Cal.",kg:1200,cal:"GG",cat:"Extra",ub:"Cámara 1",t:"8°C",st:"Envasado"},{l:"L-0210-04",p:"Berenjena",kg:980,cal:"Mediano",cat:"Primera",ub:"Expedición",t:"14°C",st:"Expedido"},{l:"L-0209-05",p:"Tomate RAF",kg:2100,cal:"G",cat:"Extra",ub:"Expedido",t:"—",st:"Enviado"}].map((r,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:10,fontFamily:"monospace"}}>{r.l}</TD><TD style={{fontSize:12,fontWeight:500}}>{r.p}</TD><TD style={{fontSize:12,fontWeight:700}}>{r.kg}</TD><TD style={{fontSize:11}}>{r.cal}</TD><TD><Badge color={r.cat==="Extra"?"green":"blue"} sz="xs">{r.cat}</Badge></TD><TD style={{fontSize:11}}>{r.ub}</TD><TD style={{fontSize:11}}>{r.t}</TD><TD><Badge color={r.st==="Listo"?"green":r.st==="Clasificando"?"yellow":r.st==="Envasado"?"blue":"gray"} sz="xs">{r.st}</Badge></TD></tr>)}</tbody>
        </table></div>
      </Section></Card>
      <Card style={{padding:16}}><Section title="🏷 Envasado y Etiquetado">
        {[{n:"Flow-pack Tomate RAF 500g",eti:"EAN-13 + Lote + Caduc.",dest:"CASI — Supers España",uds:742,st:"En proceso"},{n:"Caja 6kg Pimiento California",eti:"GS1-128 + GlobalGAP#",dest:"Agrupaejido — Export Alemania",uds:200,st:"Completado"},{n:"Caja 5kg Pepino granel",eti:"RFID + QR trazabilidad",dest:"Unica Group — Holanda",uds:480,st:"Completado"},{n:"Bandeja Berenjena 1kg",eti:"EAN-13 + Bio",dest:"Mercado local Almería",uds:320,st:"Pendiente"}].map((e,i)=><div key={i} style={{padding:12,background:i%2===0?"#F0FDF4":"#fff",borderRadius:8,marginBottom:6,border:"1px solid #E5E7EB"}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:12,fontWeight:700}}>{e.n}</span><Badge color={e.st==="Completado"?"green":e.st==="En proceso"?"yellow":"gray"} sz="xs">{e.st}</Badge></div>
          <div style={{fontSize:10,color:C.txtL,marginTop:2}}>{e.eti}</div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:4,fontSize:11}}><span>{e.dest}</span><span style={{fontWeight:600}}>{e.uds} uds</span></div>
        </div>)}
      </Section></Card>
    </div>
  </>;

  /* Módulos: Comercialización + Cooperativa Management + Marketplace Agrícola */
  const ComercialTab=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={TrendingUp} label="Ventas Semana" value="€28,450" color={AG}/><SC icon={Truck} label="Envíos" value="12" color={C.info}/><SC icon={Globe} label="Destinos" value="4 países" color={C.acc}/><SC icon={Users} label="Compradores" value="6" color={C.priL}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="🤝 Comercialización — Compradores">
        <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Comprador</TH><TH>Tipo</TH><TH>Producto</TH><TH>Kg/Sem</TH><TH>€/kg</TH><TH>Total €</TH><TH>Destino</TH></tr></thead>
          <tbody>{[{b:"CASI Almería",tp:"Cooperativa",p:"Tomate RAF",kg:5600,pr:2.90,d:"España"},{b:"Unica Group",tp:"Cooperativa",p:"Pepino",kg:8200,pr:0.64,d:"Holanda"},{b:"Agrupaejido",tp:"Alhóndiga",p:"Pimiento Cal.",kg:3800,pr:1.48,d:"Alemania"},{b:"Mercado Local",tp:"Venta directa",p:"Berenjena",kg:980,pr:0.85,d:"Almería"},{b:"Export France SAS",tp:"Exportador",p:"Tomate RAF",kg:1650,pr:3.20,d:"Francia"},{b:"Agro Levante",tp:"Distribuidor",p:"Varios",kg:2200,pr:1.10,d:"Valencia"}].map((r,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:12,fontWeight:600}}>{r.b}</TD><TD><Badge color={r.tp==="Cooperativa"?"green":r.tp==="Alhóndiga"?"blue":"orange"} sz="xs">{r.tp}</Badge></TD><TD style={{fontSize:11}}>{r.p}</TD><TD style={{fontSize:12,fontWeight:600}}>{r.kg.toLocaleString()}</TD><TD style={{fontSize:11}}>€{r.pr}</TD><TD style={{fontSize:12,fontWeight:700,color:AG}}>€{(r.kg*r.pr).toFixed(0)}</TD><TD style={{fontSize:11}}>{r.d}</TD></tr>)}</tbody>
        </table></div>
      </Section></Card>
      <div>
        <Card style={{padding:16,marginBottom:12}}><Section title="🏛 Cooperativa — CASI Almería">
          {[{l:"Socio Nº",v:"#2847"},{l:"Kg entregados (campaña)",v:"45,200 kg"},{l:"Liquidación media",v:"€2.88/kg"},{l:"Aportación capital",v:"€4,500"},{l:"Próxima Asamblea",v:"15/Mar/2026"},{l:"Estado cuenta",v:"Al corriente ✓"}].map((x,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12}}>{x.l}</span><span style={{fontSize:12,fontWeight:600}}>{x.v}</span></div>)}
        </Section></Card>
        <Card style={{padding:16}}><Section title="🛒 Marketplace Agrícola">
          {[{p:"Tomate RAF Extra G/GG",pr:"€2.85-3.20/kg",disp:"1,850 kg",v:"Alta demanda"},{p:"Pimiento California Rojo GG",pr:"€1.45-1.55/kg",disp:"1,200 kg",v:"Estable"},{p:"Pepino Almería 14-18cm",pr:"€0.62-0.68/kg",disp:"2,400 kg",v:"Bajando"}].map((m,i)=><div key={i} style={{padding:10,background:"#F0FDF4",borderRadius:8,marginBottom:6,border:"1px solid #BBF7D0"}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:12,fontWeight:700}}>{m.p}</span><span style={{fontSize:11,color:AG,fontWeight:600}}>{m.pr}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:2,fontSize:10,color:C.txtL}}><span>Disponible: {m.disp}</span><span>{m.v}</span></div>
          </div>)}
        </Section></Card>
      </div>
    </div>
  </>;

  /* Módulos: Facturación Agrícola + Rentabilidad Parcela + Costes Producción + Subvenciones PAC + DUN/SIGPAC + API SIGPAC */
  const EconomiaTab=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={DollarSign} label="Ingresos Campaña" value="€142,800" color={AG}/><SC icon={TrendingUp} label="Beneficio Bruto" value="€48,200" color={C.ok}/><SC icon={FileText} label="Subvención PAC" value="€12,450" color="#3B82F6"/><SC icon={AlertTriangle} label="Coste/kg medio" value="€0.42" color="#F59E0B"/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="💰 Rentabilidad por Parcela"><div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Parcela</TH><TH>Cultivo</TH><TH>Ingresos</TH><TH>Costes</TH><TH>Beneficio</TH><TH>€/m²</TH><TH>Rent.</TH></tr></thead>
        <tbody>{[{p:"P-001",c:"Tomate RAF",ing:52200,cos:28400,m2:12000},{p:"P-002",c:"Pimiento",ing:26800,cos:15200,m2:8000},{p:"P-003",c:"Pepino",ing:27800,cos:18600,m2:15000},{p:"P-006",c:"Berenjena",ing:13260,cos:8800,m2:9000}].map((r,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD><Badge color="green" sz="xs">{r.p}</Badge></TD><TD style={{fontSize:12}}>{r.c}</TD><TD style={{fontSize:12,fontWeight:600,color:AG}}>€{r.ing.toLocaleString()}</TD><TD style={{fontSize:12,color:"#EF4444"}}>€{r.cos.toLocaleString()}</TD><TD style={{fontSize:12,fontWeight:700,color:C.pri}}>€{(r.ing-r.cos).toLocaleString()}</TD><TD style={{fontSize:11}}>€{((r.ing-r.cos)/r.m2).toFixed(2)}</TD><TD style={{fontSize:12,fontWeight:700,color:((r.ing-r.cos)/r.cos*100)>30?C.ok:"#F59E0B"}}>{((r.ing-r.cos)/r.cos*100).toFixed(0)}%</TD></tr>)}</tbody>
      </table></div></Section></Card>
      <Card style={{padding:16}}><Section title="📊 Desglose Costes"><ResponsiveContainer width="100%" height={200}><PieChart><Pie data={[{name:"Mano obra",value:42},{name:"Insumos",value:18},{name:"Riego/Energía",value:12},{name:"Plásticos",value:8},{name:"Transporte",value:7},{name:"Amortización",value:8},{name:"Otros",value:5}]} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({name,value})=>`${name}: ${value}%`}>{["#EF4444","#F59E0B","#3B82F6",AG,"#8B5CF6","#EC4899","#6B7280"].map((c2,i)=><Cell key={i} fill={c2}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></Section></Card>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:16}}>
      <Card style={{padding:16}}><Section title="🇪🇺 Subvenciones PAC / DUN / SIGPAC">
        {[{n:"PAC — Pago Básico 2025",v:"€5,280",st:"Cobrado",f:"15/Oct/2025"},{n:"PAC — Pago Verde (Greening)",v:"€3,170",st:"Cobrado",f:"15/Oct/2025"},{n:"PAC — Ayuda jóvenes agric.",v:"€2,000",st:"Solicitado",f:"Pendiente"},{n:"PAC — Eco-regímenes 2026",v:"€2,000",st:"En preparación",f:"Plazo: May/26"},{n:"DUN/SIGPAC — Declaración 2026",v:"8.6 ha declaradas",st:"Borrador",f:"Plazo: Abr/26"},{n:"API SIGPAC — Parcelas verificadas",v:"6/6 OK",st:"Sincronizado",f:"Últ.: 01/Feb/26"}].map((s2,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #F3F4F6"}}><div><div style={{fontSize:12,fontWeight:600}}>{s2.n}</div><div style={{fontSize:10,color:C.txtL}}>{s2.f}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:12,fontWeight:700,color:AG}}>{s2.v}</div><div style={{fontSize:10}}>{s2.st}</div></div></div>)}
      </Section></Card>
      <Card style={{padding:16}}><Section title="🧾 Facturación Agrícola">
        {[{n:"F-2026/042",cl:"CASI Almería",imp:"€5,365",f:"11/02/2026",st:"Emitida"},{n:"F-2026/041",cl:"Unica Group",imp:"€1,536",f:"10/02/2026",st:"Cobrada"},{n:"F-2026/040",cl:"Agrupaejido",imp:"€1,740",f:"10/02/2026",st:"Cobrada"},{n:"F-2026/039",cl:"Export France",imp:"€5,280",f:"08/02/2026",st:"Pend. cobro"},{n:"F-2026/038",cl:"Mercado Local",imp:"€833",f:"08/02/2026",st:"Cobrada"}].map((f2,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #F3F4F6"}}><div><div style={{fontSize:12,fontWeight:600,fontFamily:"monospace"}}>{f2.n}</div><div style={{fontSize:10,color:C.txtL}}>{f2.cl} · {f2.f}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:700,color:AG}}>{f2.imp}</div><Badge color={f2.st==="Cobrada"?"green":f2.st==="Emitida"?"blue":"orange"} sz="xs">{f2.st}</Badge></div></div>)}
        <Btn small primary icon={Plus} onClick={()=>alert("Nueva factura agrícola (demo)")} style={{width:"100%",justifyContent:"center",marginTop:10}}>Nueva Factura</Btn>
      </Section></Card>
    </div>
  </>;

  /* Módulos: Certificaciones BIO + GlobalGAP + Residuo Cero */
  const CertificacionesTab=()=><>
    <div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:16}}>
      {[{n:"GlobalGAP v6",ic:"🌍",exp:"15/Sep/2026",aud:"Bureau Veritas",prog:100,c2:AG,docs:["IFA Checklist v6 ✓","GRASP Social 85%","CoC Chain Custody ✓","Auditoría — Jul/26"]},
        {n:"Residuo Cero — AENOR",ic:"♻️",exp:"01/Mar/2027",aud:"AENOR",prog:100,c2:"#3B82F6",docs:["Multirresiduo Q4 ✓","Plan MIP documentado ✓","Registro tratamientos ✓","Próx. análisis: Mar/26"]},
        {n:"Producción Integrada",ic:"🌱",exp:"Indefinido",aud:"Junta Andalucía",prog:100,c2:"#8B5CF6",docs:["Cuaderno campo digital ✓","Asistencia técnica ✓","Umbrales cumplidos ✓","Inscripción RAPI ✓"]}
      ].map((cert,i)=><Card key={i} style={{padding:20}}>
        <div style={{textAlign:"center",marginBottom:12}}><span style={{fontSize:36}}>{cert.ic}</span><h3 style={{fontSize:16,fontWeight:800,margin:"6px 0 2px"}}>{cert.n}</h3><Badge color="green">Certificado</Badge></div>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:12}}>
          {[{l:"Expiración",v:cert.exp},{l:"Auditor",v:cert.aud},{l:"Cumplimiento",v:cert.prog+"%"}].map((x,j)=><div key={j} style={{display:"flex",justifyContent:"space-between",fontSize:11}}><span>{x.l}</span><span style={{fontWeight:600}}>{x.v}</span></div>)}
          <div style={{height:4,background:"#E5E7EB",borderRadius:2,marginTop:4}}><div style={{height:4,background:cert.c2,borderRadius:2,width:cert.prog+"%"}} /></div>
        </div>
        <div style={{marginTop:12,padding:10,background:"#FAFBFC",borderRadius:8}}>{cert.docs.map((d,j)=><div key={j} style={{fontSize:11,padding:"2px 0"}}>{d}</div>)}</div>
      </Card>)}
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="📝 Próximas Auditorías">
        {[{a:"GRASP — Auditoría social",f:"15/Mar/2026",aud:"Bureau Veritas",prog:85},{a:"Análisis multirresiduo Q1",f:"20/Mar/2026",aud:"AGQ Labs",prog:0},{a:"GlobalGAP — Anual",f:"Jul/2026",aud:"Bureau Veritas",prog:20},{a:"Huella Carbono ISO 14067",f:"Sep/2026",aud:"En evaluación",prog:10}].map((a,i)=><div key={i} style={{padding:10,background:"#FFF7ED",borderRadius:8,marginBottom:8,border:"1px solid #FED7AA"}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:12,fontWeight:700}}>{a.a}</span><span style={{fontSize:10,color:C.txtL}}>{a.f}</span></div>
          <div style={{fontSize:10,color:C.txtL,marginTop:2}}>{a.aud}</div>
          <div style={{height:3,background:"#E5E7EB",borderRadius:2,marginTop:6}}><div style={{height:3,background:"#F59E0B",borderRadius:2,width:a.prog+"%"}} /></div>
        </div>)}
      </Section></Card>
      <Card style={{padding:16}}><Section title="🧪 Análisis de Residuos">
        {[{f:"05/Feb/2026",lab:"AGQ Labs",tipo:"Multirresiduo (420 m.a.)",res:"0 detecciones"},{f:"12/Ene/2026",lab:"AGQ Labs",tipo:"Metales pesados",res:"Dentro límites"},{f:"20/Dic/2025",lab:"Lab. Agroalim.",tipo:"Multirresiduo campaña",res:"0 detecciones"},{f:"15/Nov/2025",lab:"AGQ Labs",tipo:"Nitratos en hoja",res:"1,840 ppm (OK)"}].map((a,i)=><div key={i} style={{padding:10,background:"#F0FDF4",borderRadius:8,marginBottom:6,border:"1px solid #BBF7D0"}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:12,fontWeight:600}}>{a.tipo}</span><Badge color="green" sz="xs">{a.res}</Badge></div>
          <div style={{fontSize:10,color:C.txtL,marginTop:2}}>{a.f} · {a.lab}</div>
        </div>)}
      </Section></Card>
    </div>
  </>;

  /* Módulos: Convenio Agrario + Riesgos Lab. Campo + PRL Agrícola + Combustible + Mantenimiento Equipos */
  const PRLTab=()=><>
    <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Shield} label="Convenio" value="Campo Almería" color={C.pri}/><SC icon={AlertTriangle} label="Accidentes" value="0 campaña" color={C.ok}/><SC icon={Users} label="Formación PRL" value="8/8 ✓" color={AG}/><SC icon={FileText} label="Rev. Equipos" value="100%" color={C.info}/>
    </div>
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:16}}><Section title="📋 Convenio Colectivo — Campo Almería 2024-2026">
        {[{l:"Jornada ordinaria",v:"6h 30min/día (39h/sem)"},{l:"Jornal mínimo (Peón)",v:"€55.80/día"},{l:"Jornal Especialista",v:"€58.20/día"},{l:"Jornal Tractorista",v:"€60.50-68.00/día"},{l:"Jornal Encargado/a",v:"€68.00-72.00/día"},{l:"Plus transporte",v:"€3.50/día (>5km)"},{l:"Plus toxicidad",v:"€4.20/día"},{l:"Horas extra",v:"€9.80/hora"},{l:"Pagas extra",v:"2 anuales (Jun+Dic)"},{l:"Vacaciones",v:"30 días naturales"},{l:"Vigencia",v:"01/01/2024 — 31/12/2026"}].map((x,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12}}>{x.l}</span><span style={{fontSize:12,fontWeight:600}}>{x.v}</span></div>)}
      </Section></Card>
      <div>
        <Card style={{padding:16,marginBottom:12}}><Section title="⚠ PRL — Prevención Riesgos Laborales">
          {[{r:"Exposición fitosanitarios",m:"EPI: guantes nitrilo, FFP3, gafas, mono Tyvek"},{r:"Golpe de calor",m:"Agua, descansos 15min/2h, horario verano 5:00-12:00"},{r:"Caída en altura",m:"Arnés + línea vida >2m, formación anual"},{r:"Cortes (poda)",m:"Guantes anticorte, protector, botiquín parcela"},{r:"Riesgo biológico",m:"Evaluación exposición, vigilancia salud"},{r:"Atropello maquinaria",m:"Señalización, vel. <20km/h, retrovisores"}].map((r,i)=><div key={i} style={{padding:8,background:i%2===0?"#FFF7ED":"#fff",borderRadius:6,marginBottom:4}}>
            <div style={{fontSize:12,fontWeight:600}}>{r.r}</div>
            <div style={{fontSize:10,color:C.txtL,marginTop:2}}>{r.m}</div>
          </div>)}
        </Section></Card>
        <Card style={{padding:16}}><Section title="⛽ Combustible y Mantenimiento">
          {[{m:"Tractor NH T4",comb:"Diésel 12L/h",coste:"€18/h",mant:"Aceite+filtros: 15/Ene/26"},{m:"Pulverizador Berthoud",comb:"—",coste:"—",mant:"Calibración: 20/Dic/25"},{m:"Carretilla Toyota 1.5T",comb:"Eléctrica",coste:"€1.2/h",mant:"Batería: Hoy (en curso)"},{m:"Nebulizadora Stihl",comb:"Gasolina 1.2L/h",coste:"€2/h",mant:"Bujía: 10/Feb/26"},{m:"Motobomba 15CV",comb:"Eléctrica 11kW",coste:"€1.5/h",mant:"Rodamientos: 01/Feb/26"}].map((m,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><div><div style={{fontSize:12,fontWeight:600}}>{m.m}</div><div style={{fontSize:10,color:C.txtL}}>{m.comb} · {m.coste}</div></div><div style={{fontSize:10,color:C.txtL,textAlign:"right"}}>{m.mant}</div></div>)}
        </Section></Card>
      </div>
    </div>
  </>;


  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div style={{background:`linear-gradient(135deg,${AG}dd,${AG}88)`,borderRadius:16,padding:"20px 24px",color:"#fff",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
      <div><div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:32}}>🌿</span><div><h2 style={{fontSize:20,fontWeight:800,margin:0}}>AgroControl — Almería</h2><p style={{fontSize:12,opacity:.8,margin:"2px 0 0"}}>Gestión integral de explotaciones agrícolas · 36 módulos · RGPD + GlobalGAP</p></div></div></div>
      <div style={{display:"flex",gap:6}}><Btn small onClick={()=>go("sector-agrocontrol")} style={{background:"rgba(255,255,255,.2)",color:"#fff",border:"1px solid rgba(255,255,255,.3)"}}>Ver todos los módulos</Btn></div>
    </div>
    <div style={{display:"flex",gap:4,marginBottom:16,overflowX:"auto",paddingBottom:4}}>
      {tabs.map(t2=><button key={t2.id} onClick={()=>setTab(t2.id)} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:tab===t2.id?700:400,background:tab===t2.id?AG:"#F3F4F6",color:tab===t2.id?"#fff":C.txtL,transition:"all .15s",whiteSpace:"nowrap"}}><t2.i size={14}/>{t2.l}</button>)}
    </div>
    {tab==="dashboard"&&<AgroDash/>}
    {tab==="parcelas"&&<ParcelasTab/>}
    {tab==="cuaderno"&&<CuadernoTab/>}
    {tab==="jornales"&&<JornalesTab/>}
    {tab==="cosecha"&&<CosechaTab/>}
    {tab==="tratamientos"&&<TratamientosTab/>}
    {tab==="maquinaria"&&<MaquinariaTab/>}
    {tab==="trazabilidad"&&<TrazabilidadTab/>}
    {tab==="riego"&&<RiegoTab/>}
    {tab==="planificacion"&&<PlanificacionTab/>}
    {tab==="iot"&&<IoTTab/>}
    {tab==="postcosecha"&&<PostCosechaTab/>}
    {tab==="comercial"&&<ComercialTab/>}
    {tab==="economia"&&<EconomiaTab/>}
    {tab==="certificaciones"&&<CertificacionesTab/>}
    {tab==="prl"&&<PRLTab/>}
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: PRICING / PLAN BUILDER — sistema de venta
   ═══════════════════════════════════════════════ */
const PricingPage = ({go}) => {
  const [step,setStep]=useState(1);
  const [sector,setSector]=useState(null);
  const [plan,setPlan]=useState(null);
  const [selectedMods,setSelectedMods]=useState([]);
  const [emCount,setEmCount]=useState(10);
  const [billing,setBilling]=useState("monthly");
  const [companyName,setCompanyName]=useState("");
  const [companyEmail,setCompanyEmail]=useState("");
  const [showConfirm,setShowConfirm]=useState(false);

  const sectorData=sector?SECTORS.find(s=>s.id===sector):null;
  const sectorMods=sector?SECTOR_MODULES[sector]||[]:[];
  const sectorPrice=sector?SECTOR_PRICING[sector]||{base:12,perModule:1.5}:{base:0,perModule:0};

  const coreMods=["Fichaje PIN+Geo","Turnos Partidos","Nóminas","Calendario","Festivos","Empleados CRUD","Tareas","Vehículos","Herramientas","Puestos de Trabajo","Entregas/Devoluciones","Dispositivos","Recordatorios","Chat Interno","Reportes","Mapas Fichaje","Historial 5 Años","Auditoría RGPD"];

  const toggleMod=(m)=>setSelectedMods(p=>p.includes(m)?p.filter(x=>x!==m):[...p,m]);
  const selectAll=()=>setSelectedMods(sectorMods);
  const selectNone=()=>setSelectedMods([]);

  const calcPrice=()=>{
    const base=9;
    let sectorCost=0;
    if(plan==="sector_full") sectorCost=sectorPrice.base-base;
    else if(plan==="sector_pick") sectorCost=selectedMods.length*sectorPrice.perModule;
    else if(plan==="enterprise") sectorCost=sectorPrice.base*1.5-base;
    const monthly=(base+sectorCost)*emCount;
    const yearly=monthly*12*.85;
    return {monthly:Math.round(monthly*100)/100,yearly:Math.round(yearly*100)/100,perEmp:Math.round((base+sectorCost)*100)/100};
  };
  const price=calcPrice();
  const disc=billing==="yearly"?15:0;
  const total=billing==="yearly"?price.yearly:price.monthly;

  return <div style={{padding:"20px 24px",maxWidth:1000,margin:"0 auto"}}>
    {/* Progress Steps */}
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:4,marginBottom:24}}>
      {[{n:1,l:"Sector"},{n:2,l:"Plan"},{n:3,l:"Módulos"},{n:4,l:"Resumen"}].map((s,i)=><div key={s.n} style={{display:"contents"}}>
        <div key={s.n} style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}} onClick={()=>{if(s.n<=step)setStep(s.n)}}>
          <div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,background:step>=s.n?C.priL:"#E5E7EB",color:step>=s.n?"#fff":C.txtL,transition:"all .2s"}}>{step>s.n?<Check size={16}/>:s.n}</div>
          <span style={{fontSize:13,fontWeight:step===s.n?700:400,color:step>=s.n?C.txt:C.txtL}}>{s.l}</span>
        </div>
        {i<3&&<div style={{width:50,height:2,background:step>s.n?C.priL:"#E5E7EB",borderRadius:1}}/>}
      </div>)}
    </div>

    {/* STEP 1: Select Sector */}
    {step===1&&<div>
      <div style={{textAlign:"center",marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,margin:"0 0 6px"}}>¿A qué sector pertenece tu empresa?</h2><p style={{fontSize:14,color:C.txtL}}>Selecciona tu sector para ver los módulos especializados disponibles</p></div>
      <div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {SECTORS.map(s=><div key={s.id} onClick={()=>{setSector(s.id);setSelectedMods([]);setPlan(null);setStep(2)}} style={{padding:18,borderRadius:14,border:sector===s.id?`2px solid ${s.color}`:"2px solid #E5E7EB",cursor:"pointer",background:sector===s.id?`${s.color}08`:"#fff",transition:"all .15s"}} onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"} onMouseLeave={e=>e.currentTarget.style.transform=""}>
          <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:28}}>{s.icon}</span><div><div style={{fontSize:14,fontWeight:700}}>{s.name}</div><div style={{fontSize:11,color:C.txtL}}>{s.desc}</div></div></div>
          <div style={{display:"flex",gap:4,marginTop:8}}><Badge color="blue">{(SECTOR_MODULES[s.id]||[]).length} módulos</Badge><Badge color="green">Desde €{(SECTOR_PRICING[s.id]||{base:12}).base}/emp</Badge>{s.badge&&<Badge color="orange">{s.badge}</Badge>}</div>
        </div>)}
      </div>
      <div style={{textAlign:"center",marginTop:16}}><p style={{fontSize:12,color:C.txtL}}>También puedes usar solo el <strong>Core RRHH (€9/emp/mes)</strong> sin módulos sectoriales</p><Btn primary onClick={()=>{setSector(null);setPlan("core_only");setStep(4)}}>Solo Core RRHH →</Btn></div>
    </div>}

    {/* STEP 2: Select Plan */}
    {step===2&&sectorData&&<div>
      <div style={{textAlign:"center",marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,margin:"0 0 6px"}}>{sectorData.icon} Planes para {sectorData.name}</h2><p style={{fontSize:14,color:C.txtL}}>Elige cómo quieres contratar los módulos de {sectorData.name}</p></div>
      <div className="rg-price3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {/* Plan Core */}
        <Card style={{padding:22,border:"2px solid #E5E7EB"}}><div style={{fontSize:11,fontWeight:600,color:C.txtL,textTransform:"uppercase",letterSpacing:1}}>CORE</div><h3 style={{fontSize:20,fontWeight:800,margin:"6px 0"}}>Solo RRHH</h3><div style={{margin:"8px 0 16px"}}><span style={{fontSize:32,fontWeight:800,color:C.pri}}>€9</span><span style={{fontSize:13,color:C.txtL}}>/emp/mes</span></div><div style={{display:"flex",flexDirection:"column",gap:6}}>
          {coreMods.slice(0,10).map((m,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:6,fontSize:12}}><CheckCircle size={12} color={C.ok}/>{m}</div>)}
          <div style={{fontSize:11,color:C.txtL}}>+ {coreMods.length-10} más</div>
        </div><Btn primary style={{width:"100%",marginTop:16,justifyContent:"center"}} onClick={()=>{setPlan("core_only");setStep(4)}}>Seleccionar Core</Btn></Card>

        {/* Plan Sector Completo */}
        <Card style={{padding:22,border:`2px solid ${sectorData.color}`,position:"relative"}}><div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50)",background:sectorData.color,color:"#fff",padding:"3px 14px",borderRadius:99,fontSize:11,fontWeight:700}}>⭐ RECOMENDADO</div><div style={{fontSize:11,fontWeight:600,color:sectorData.color,textTransform:"uppercase",letterSpacing:1}}>SECTOR COMPLETO</div><h3 style={{fontSize:20,fontWeight:800,margin:"6px 0"}}>Core + {sectorData.name}</h3><div style={{margin:"8px 0 16px"}}><span style={{fontSize:32,fontWeight:800,color:sectorData.color}}>€{sectorPrice.base}</span><span style={{fontSize:13,color:C.txtL}}>/emp/mes</span></div><div style={{display:"flex",flexDirection:"column",gap:6}}>
          {["✅ Todo el Core RRHH (18 módulos)",`✅ TODOS los ${sectorMods.length} módulos ${sectorData.name}`,"✅ Soporte prioritario","✅ Actualizaciones incluidas","✅ Onboarding personalizado"].map((m,i)=><div key={i} style={{fontSize:12,fontWeight:i<2?600:400}}>{m}</div>)}
        </div><Btn primary style={{width:"100%",marginTop:16,justifyContent:"center",background:sectorData.color}} onClick={()=>{setPlan("sector_full");setSelectedMods(sectorMods);setStep(3)}}>Todos los Módulos</Btn></Card>

        {/* Plan À la carte */}
        <Card style={{padding:22,border:"2px solid #E5E7EB"}}><div style={{fontSize:11,fontWeight:600,color:C.acc,textTransform:"uppercase",letterSpacing:1}}>À LA CARTE</div><h3 style={{fontSize:20,fontWeight:800,margin:"6px 0"}}>Core + Módulos</h3><div style={{margin:"8px 0 16px"}}><span style={{fontSize:32,fontWeight:800,color:C.acc}}>€9+</span><span style={{fontSize:13,color:C.txtL}}> desde €{sectorPrice.perModule}/módulo</span></div><div style={{display:"flex",flexDirection:"column",gap:6}}>
          {["✅ Todo el Core RRHH (18 módulos)",`🔧 Elige los módulos que necesites`,`💰 €${sectorPrice.perModule}/módulo adicional/mes`,"📊 Escala cuando quieras","🔄 Cambia módulos cada mes"].map((m,i)=><div key={i} style={{fontSize:12}}>{m}</div>)}
        </div><Btn primary style={{width:"100%",marginTop:16,justifyContent:"center",background:C.acc}} onClick={()=>{setPlan("sector_pick");setSelectedMods([]);setStep(3)}}>Elegir Módulos →</Btn></Card>
      </div>
      <div style={{textAlign:"center",marginTop:12}}><button onClick={()=>setStep(1)} style={{background:"none",border:"none",color:C.priL,cursor:"pointer",fontSize:13}}>← Cambiar sector</button></div>
    </div>}

    {/* STEP 3: Select Modules */}
    {step===3&&sectorData&&<div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <div><h2 style={{fontSize:20,fontWeight:800,margin:"0 0 4px"}}>{sectorData.icon} Módulos {sectorData.name}</h2><p style={{fontSize:13,color:C.txtL}}>{plan==="sector_full"?"Todos incluidos — puedes desmarcar si no necesitas alguno":"Selecciona los módulos que necesitas"}</p></div>
        <div style={{display:"flex",gap:6,alignItems:"center"}}><Badge color="blue">{selectedMods.length}/{sectorMods.length} seleccionados</Badge><Btn small onClick={selectAll}>Todos</Btn><Btn small onClick={selectNone}>Ninguno</Btn><Btn small primary onClick={()=>setStep(4)}>Continuar →</Btn></div>
      </div>
      <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
        <Card style={{padding:16,maxHeight:500,overflowY:"auto"}}><div className="rg-mod2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>{sectorMods.map((m,i)=><div key={i} onClick={()=>toggleMod(m)} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:8,cursor:"pointer",background:selectedMods.includes(m)?`${sectorData.color}10`:"#FAFBFC",border:`1px solid ${selectedMods.includes(m)?sectorData.color:"#F3F4F6"}`,transition:"all .1s"}}>
          <div style={{width:18,height:18,borderRadius:4,border:`2px solid ${selectedMods.includes(m)?sectorData.color:"#CBD5E1"}`,background:selectedMods.includes(m)?sectorData.color:"#fff",display:"flex",alignItems:"center",justifyContent:"center"}}>{selectedMods.includes(m)&&<Check size={11} color="#fff"/>}</div>
          <span style={{fontSize:12,fontWeight:selectedMods.includes(m)?600:400}}>{m}</span>
        </div>)}</div></Card>
        <div>
          <Card style={{padding:18,position:"sticky",top:20}}>
            <h4 style={{fontSize:15,fontWeight:700,margin:"0 0 12px"}}>💰 Resumen Precio</h4>
            <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12}}>Core RRHH</span><span style={{fontSize:12,fontWeight:600}}>€9/emp</span></div>
            {plan==="sector_full"?<div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12}}>{sectorData.name} completo</span><span style={{fontSize:12,fontWeight:600,color:sectorData.color}}>€{sectorPrice.base-9}/emp</span></div>:
            <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #F3F4F6"}}><span style={{fontSize:12}}>{selectedMods.length} módulos × €{sectorPrice.perModule}</span><span style={{fontSize:12,fontWeight:600,color:C.acc}}>€{(selectedMods.length*sectorPrice.perModule).toFixed(2)}/emp</span></div>}
            <div style={{display:"flex",justifyContent:"space-between",padding:"8px 0",marginTop:4}}><span style={{fontSize:14,fontWeight:700}}>TOTAL</span><span style={{fontSize:18,fontWeight:800,color:C.pri}}>€{price.perEmp}/emp/mes</span></div>
            <div style={{marginTop:8}}><Input label="Nº empleados" type="number" value={emCount} onChange={v=>setEmCount(Math.max(1,+v))}/></div>
            <div style={{padding:"10px 0",textAlign:"center",marginTop:8,background:"#EFF6FF",borderRadius:8}}><div style={{fontSize:11,color:C.txtL}}>Factura mensual estimada</div><div style={{fontSize:24,fontWeight:800,color:C.pri}}>€{(price.perEmp*emCount).toFixed(2)}</div><div style={{fontSize:10,color:C.ok}}>Anual: €{(price.perEmp*emCount*12*.85).toFixed(2)} (-15%)</div></div>
            <Btn primary style={{width:"100%",marginTop:12,justifyContent:"center"}} onClick={()=>setStep(4)}>Continuar →</Btn>
          </Card>
        </div>
      </div>
      <div style={{textAlign:"center",marginTop:12}}><button onClick={()=>setStep(2)} style={{background:"none",border:"none",color:C.priL,cursor:"pointer",fontSize:13}}>← Cambiar plan</button></div>
    </div>}

    {/* STEP 4: Summary & Checkout */}
    {step===4&&<div>
      <div style={{textAlign:"center",marginBottom:20}}><h2 style={{fontSize:22,fontWeight:800,margin:"0 0 6px"}}>📋 Resumen de tu Plan</h2><p style={{fontSize:14,color:C.txtL}}>Revisa y confirma tu suscripción</p></div>
      <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <Card style={{padding:22}}>
          <h4 style={{fontSize:16,fontWeight:700,margin:"0 0 14px"}}>Detalles del Plan</h4>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <div style={{display:"flex",justifyContent:"space-between",padding:"8px 12px",background:"#F9FAFB",borderRadius:8}}><span style={{fontSize:13}}>Plan</span><Badge color="blue">{plan==="core_only"?"Core RRHH":plan==="sector_full"?`${sectorData?.name} Completo`:`${sectorData?.name} À la Carte`}</Badge></div>
            {sectorData&&<div style={{display:"flex",justifyContent:"space-between",padding:"8px 12px",background:"#F9FAFB",borderRadius:8}}><span style={{fontSize:13}}>Sector</span><span style={{fontSize:13,fontWeight:600}}>{sectorData.icon} {sectorData.name}</span></div>}
            <div style={{display:"flex",justifyContent:"space-between",padding:"8px 12px",background:"#F9FAFB",borderRadius:8}}><span style={{fontSize:13}}>Módulos Core</span><span style={{fontSize:13,fontWeight:600}}>18 incluidos</span></div>
            {sectorData&&<div style={{display:"flex",justifyContent:"space-between",padding:"8px 12px",background:"#F9FAFB",borderRadius:8}}><span style={{fontSize:13}}>Módulos Sector</span><span style={{fontSize:13,fontWeight:600}}>{selectedMods.length} de {sectorMods.length}</span></div>}
            <div style={{display:"flex",justifyContent:"space-between",padding:"8px 12px",background:"#F9FAFB",borderRadius:8}}><span style={{fontSize:13}}>RGPD</span><Badge color="green">✓ Cumple</Badge></div>
          </div>
          <div style={{marginTop:14}}><Input label="Nombre de empresa" value={companyName} onChange={setCompanyName} placeholder="Tu empresa S.L."/></div>
          <div style={{marginTop:8}}><Input label="Email contacto" value={companyEmail} onChange={setCompanyEmail} placeholder="admin@tuempresa.es"/></div>
          <div style={{marginTop:8}}><Input label="Nº empleados" type="number" value={emCount} onChange={v=>setEmCount(Math.max(1,+v))}/></div>
          <div style={{display:"flex",gap:8,marginTop:10}}>{["monthly","yearly"].map(b=><button key={b} onClick={()=>setBilling(b)} style={{flex:1,padding:"10px",borderRadius:8,border:billing===b?`2px solid ${C.priL}`:"2px solid #E5E7EB",background:billing===b?"#EFF6FF":"#fff",cursor:"pointer",fontSize:13,fontWeight:billing===b?700:400,color:billing===b?C.priL:C.txtL}}>{b==="monthly"?"Mensual":"Anual (-15%)"}</button>)}</div>
        </Card>
        <Card style={{padding:22}}>
          <h4 style={{fontSize:16,fontWeight:700,margin:"0 0 14px"}}>💳 Facturación</h4>
          <div style={{background:"linear-gradient(135deg,#0F2B46,#1B5E94)",borderRadius:12,padding:20,color:"#fff",marginBottom:16}}>
            <div style={{fontSize:11,opacity:.6}}>Total {billing==="yearly"?"anual":"mensual"}</div>
            <div style={{fontSize:36,fontWeight:800,marginTop:4}}>€{billing==="yearly"?(price.perEmp*emCount*12*.85).toFixed(2):(price.perEmp*emCount).toFixed(2)}</div>
            <div style={{fontSize:12,opacity:.7,marginTop:4}}>€{price.perEmp}/empleado/mes × {emCount} empleados</div>
            {billing==="yearly"&&<div style={{marginTop:6}}><Badge color="green">Ahorras €{((price.perEmp*emCount*12)-(price.perEmp*emCount*12*.85)).toFixed(2)}/año</Badge></div>}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><span>Core RRHH (18 mód.)</span><span>€9 × {emCount} = <strong>€{9*emCount}</strong></span></div>
            {sectorData&&plan!=="core_only"&&<div style={{display:"flex",justifyContent:"space-between",fontSize:13}}><span>{sectorData.name} ({selectedMods.length} mód.)</span><span style={{color:sectorData.color,fontWeight:600}}>€{((price.perEmp-9)*emCount).toFixed(2)}</span></div>}
            <div style={{height:1,background:"#E5E7EB"}}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:14,fontWeight:700}}><span>Subtotal/mes</span><span>€{(price.perEmp*emCount).toFixed(2)}</span></div>
            {billing==="yearly"&&<div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:C.ok}}><span>Descuento anual</span><span>-15%</span></div>}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:6,padding:"12px",background:"#F0FDF4",borderRadius:8,marginBottom:16}}>{["✓ 14 días de prueba gratis","✓ Sin permanencia — cancela cuando quieras","✓ Soporte incluido","✓ RGPD garantizado","✓ Migración de datos asistida"].map((f,i)=><div key={i} style={{fontSize:12,color:"#166534"}}>{f}</div>)}</div>
          <Btn primary style={{width:"100%",justifyContent:"center",padding:"14px",fontSize:15}} onClick={()=>setShowConfirm(true)}>🚀 Empezar Prueba Gratis 14 Días</Btn>
          <p style={{fontSize:10,color:C.txtL,textAlign:"center",marginTop:6}}>Pago con Stripe · Tarjeta o Bizum · Factura automática</p>
        </Card>
      </div>
      <div style={{textAlign:"center",marginTop:12}}><button onClick={()=>setStep(sector?3:1)} style={{background:"none",border:"none",color:C.priL,cursor:"pointer",fontSize:13}}>← Volver</button></div>
      <Modal open={showConfirm} onClose={()=>setShowConfirm(false)} title="✅ ¡Suscripción Confirmada!">
        <div style={{textAlign:"center",padding:"20px 0"}}><div style={{fontSize:48,marginBottom:12}}>🎉</div><h3 style={{fontSize:20,fontWeight:800,margin:"0 0 8px"}}>¡Bienvenido a Mi Trabajo!</h3><p style={{fontSize:14,color:C.txtL}}>Tu prueba gratuita de 14 días ha comenzado</p>
          <div style={{background:"#F9FAFB",borderRadius:10,padding:16,margin:"16px 0",textAlign:"left"}}><div style={{fontSize:13,fontWeight:600}}>Próximos pasos:</div><div style={{marginTop:8,display:"flex",flexDirection:"column",gap:6}}>{["1. Configura tu empresa y empleados","2. Activa el geofencing de tus ubicaciones","3. Invita a tus empleados (recibirán PIN)","4. Explora los módulos de tu sector","5. Contacta soporte para tu onboarding"].map((s,i)=><div key={i} style={{fontSize:12}}>{s}</div>)}</div></div>
          <Btn primary style={{margin:"0 auto"}} onClick={()=>{setShowConfirm(false);go("dashboard")}}>Ir al Dashboard →</Btn>
        </div>
      </Modal>
    </div>}
  </div>;
};

/* ═══════════════════════════════════════════════
   PAGE: ALMACÉN / INVENTARIO / ALQUILER / EVENTOS
   ═══════════════════════════════════════════════ */
const InventoryPage = ({inventory,setInventory,emps}) => {
  const [tab,setTab]=useState("all");
  const [search,setSearch]=useState("");
  const [showAdd,setShowAdd]=useState(false);
  const [showDetail,setShowDetail]=useState(null);
  const [showRental,setShowRental]=useState(null);
  const [nf,setNf]=useState({name:"",cat:"Carpas",sku:"",stock:1,acquiredCost:0,rentalPrice:0,rentalUnit:"día",location:"Almacén Principal",img:"📦"});
  const [rentalForm,setRentalForm]=useState({assignTo:"",event:"",days:1,condBefore:"excellent"});

  const cats=["all","Carpas","Mobiliario","Audio/Visual","Iluminación","Escenario","Energía","Textil","Climatización"];
  const filtered=inventory.filter(it=>(tab==="all"||it.cat===tab)&&(it.name.toLowerCase().includes(search.toLowerCase())||it.sku.toLowerCase().includes(search.toLowerCase())));

  const totalStock=inventory.reduce((a,b)=>a+b.stock,0);
  const totalAvail=inventory.reduce((a,b)=>a+b.available,0);
  const totalRented=inventory.reduce((a,b)=>a+b.rented,0);
  const totalRevenue=inventory.reduce((a,b)=>a+b.totalRevenue,0);
  const totalCost=inventory.reduce((a,b)=>a+b.acquiredCost*b.stock,0);
  const roi=totalCost>0?((totalRevenue-totalCost)/totalCost*100).toFixed(1):0;

  const doRental=(item)=>{
    const updated=inventory.map(it=>it.id===item.id?{...it,available:Math.max(0,it.available-1),rented:it.rented+1,assignedTo:emps.find(e=>e.id===+rentalForm.assignTo)?.name||rentalForm.assignTo,assignedEvent:rentalForm.event||null,totalRentals:it.totalRentals+1,totalRevenue:it.totalRevenue+(it.rentalPrice*rentalForm.days),location:rentalForm.event?`Evento: ${rentalForm.event}`:`En uso — ${emps.find(e=>e.id===+rentalForm.assignTo)?.name||"Sin asignar"}`}:it);
    setInventory(updated);setShowRental(null);setRentalForm({assignTo:"",event:"",days:1,condBefore:"excellent"});
  };

  const doReturn=(item)=>{
    setInventory(inventory.map(it=>it.id===item.id?{...it,available:it.available+1,rented:Math.max(0,it.rented-1),inEvent:Math.max(0,it.inEvent-(it.assignedEvent?1:0)),assignedTo:null,assignedEvent:null,location:"Almacén Principal"}:it));
  };

  const doAdd=()=>{
    const id=Math.max(...inventory.map(i=>i.id),0)+1;
    setInventory([...inventory,{...nf,id,available:nf.stock,rented:0,inEvent:0,condition:"excellent",assignedTo:null,assignedEvent:null,acquiredDate:new Date().toISOString().slice(0,10),totalRentals:0,totalRevenue:0}]);
    setShowAdd(false);setNf({name:"",cat:"Carpas",sku:"",stock:1,acquiredCost:0,rentalPrice:0,rentalUnit:"día",location:"Almacén Principal",img:"📦"});
  };

  return <div className="mob-pad" style={{padding:"20px 24px"}}>
    <div className="rg5" style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:12,marginBottom:16}}>
      <SC icon={Package} label="Stock Total" value={totalStock} color={C.pri}/>
      <SC icon={CheckCircle} label="Disponibles" value={totalAvail} color={C.ok} change={`${Math.round(totalAvail/totalStock*100)}%`} up/>
      <SC icon={Truck} label="En Alquiler" value={totalRented} color={C.warn}/>
      <SC icon={DollarSign} label="Ingresos Alquiler" value={`€${(totalRevenue/1000).toFixed(1)}k`} color={C.acc} change="+12%" up/>
      <SC icon={TrendingUp} label="ROI Global" value={`${roi}%`} color={roi>0?C.ok:C.err} change="vs coste adquis." up={roi>0}/>
    </div>

    <Card style={{padding:16,marginBottom:16}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{cats.map(c=><button key={c} onClick={()=>setTab(c)} style={{padding:"5px 12px",borderRadius:99,border:"none",background:tab===c?C.priL:"#F1F5F9",color:tab===c?"#fff":C.txtL,fontSize:11,fontWeight:600,cursor:"pointer"}}>{c==="all"?"Todos":c}</button>)}</div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <div style={{position:"relative"}}><Search size={14} style={{position:"absolute",left:8,top:8}} color={C.txtL}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar producto/SKU..." style={{padding:"7px 10px 7px 28px",borderRadius:8,border:"1px solid #E5E7EB",fontSize:12,width:180,outline:"none"}}/></div>
          <Btn primary icon={Plus} onClick={()=>setShowAdd(true)} small>Nuevo Producto</Btn>
        </div>
      </div>

      <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr><TH> </TH><TH>Producto</TH><TH>SKU</TH><TH>Cat.</TH><TH>Stock</TH><TH>Disp.</TH><TH>Alquilado</TH><TH>Ubicación</TH><TH>Estado</TH><TH>€/Alquiler</TH><TH>Rentabilidad</TH><TH>Acciones</TH></tr></thead>
        <tbody>{filtered.map(it=>{
          const itemRev=it.totalRevenue;const itemCost=it.acquiredCost*it.stock;const itemRoi=itemCost>0?((itemRev-itemCost)/itemCost*100).toFixed(0):0;
          return <tr key={it.id} style={{borderBottom:"1px solid #F3F4F6"}}>
            <TD><span style={{fontSize:20}}>{it.img}</span></TD>
            <TD><div style={{fontSize:13,fontWeight:600}}>{it.name}</div>{it.assignedTo&&<div style={{fontSize:10,color:C.acc}}>→ {it.assignedTo}</div>}{it.assignedEvent&&<div style={{fontSize:10,color:C.priL}}>📅 {it.assignedEvent}</div>}</TD>
            <TD style={{fontSize:11,fontFamily:"monospace"}}>{it.sku}</TD>
            <TD><Badge color="blue" sz="xs">{it.cat}</Badge></TD>
            <TD style={{fontWeight:600,textAlign:"center"}}>{it.stock}</TD>
            <TD style={{textAlign:"center"}}><span style={{color:it.available>0?C.ok:C.err,fontWeight:700}}>{it.available}</span></TD>
            <TD style={{textAlign:"center"}}><span style={{color:it.rented>0?C.warn:"#ccc",fontWeight:600}}>{it.rented}</span></TD>
            <TD style={{fontSize:11}}>{it.location}</TD>
            <TD><Badge color={it.condition==="excellent"?"green":it.condition==="good"?"blue":"yellow"}>{it.condition==="excellent"?"Excelente":it.condition==="good"?"Bueno":"Regular"}</Badge></TD>
            <TD style={{fontSize:12,fontWeight:600}}>€{it.rentalPrice}/{it.rentalUnit}</TD>
            <TD><div style={{fontSize:11}}><span style={{color:itemRoi>0?C.ok:C.err,fontWeight:700}}>{itemRoi}% ROI</span></div><div style={{fontSize:10,color:C.txtL}}>€{itemRev} ing / €{itemCost} coste</div><div style={{fontSize:10,color:C.txtL}}>{it.totalRentals} alquileres</div></TD>
            <TD><div style={{display:"flex",gap:4}}>
              {it.available>0&&<Btn small primary onClick={()=>{setShowRental(it);setRentalForm({assignTo:"",event:"",days:1,condBefore:"excellent"})}}>Alquilar</Btn>}
              {it.rented>0&&<Btn small onClick={()=>doReturn(it)}>Devolver</Btn>}
              <Btn small onClick={()=>setShowDetail(it)}><Eye size={13}/></Btn>
            </div></TD>
          </tr>})}</tbody>
      </table></div>
    </Card>

    {/* Rental Profitability Chart */}
    <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card style={{padding:20}}><Section title="📊 Rentabilidad por Categoría">
        <ResponsiveContainer width="100%" height={200}><BarChart data={cats.filter(c=>c!=="all").map(c=>{const items=inventory.filter(i=>i.cat===c);return{cat:c,ingresos:items.reduce((a,b)=>a+b.totalRevenue,0),coste:items.reduce((a,b)=>a+b.acquiredCost*b.stock,0)}}).filter(d=>d.ingresos>0||d.coste>0)}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/><XAxis dataKey="cat" tick={{fontSize:10}} angle={-20} textAnchor="end" height={50}/><YAxis tick={{fontSize:10}}/><Tooltip formatter={v=>`€${v}`}/>
          <Bar dataKey="coste" fill="#94A3B8" name="Coste adquisición" radius={[4,4,0,0]}/>
          <Bar dataKey="ingresos" fill={C.ok} name="Ingresos alquiler" radius={[4,4,0,0]}/>
        </BarChart></ResponsiveContainer>
      </Section></Card>
      <Card style={{padding:20}}><Section title="📅 Próximos Eventos con Material">
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[{ev:"Boda Martínez",date:"15/02/2026",items:3,val:"€580"},{ev:"Festival Almería",date:"12/02/2026",items:2,val:"€650"},{ev:"Congreso Tech",date:"20/02/2026",items:2,val:"€290"},{ev:"Feria Agrícola",date:"01/03/2026",items:5,val:"€1200"}].map((e,i)=>
            <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",background:"#F9FAFB",borderRadius:8}}>
              <div><div style={{fontSize:13,fontWeight:600}}>{e.ev}</div><div style={{fontSize:11,color:C.txtL}}>{e.date} · {e.items} productos</div></div>
              <Badge color="green">{e.val}</Badge>
            </div>)}
        </div>
      </Section></Card>
    </div>

    {/* Modal: Add Product */}
    <Modal open={showAdd} onClose={()=>setShowAdd(false)} title="➕ Nuevo Producto de Almacén" wide>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Input label="Nombre" value={nf.name} onChange={v=>setNf({...nf,name:v})} placeholder="Carpa 3×3m"/>
        <Input label="SKU" value={nf.sku} onChange={v=>setNf({...nf,sku:v})} placeholder="CARPA-3x3-001"/>
        <Select label="Categoría" value={nf.cat} onChange={v=>setNf({...nf,cat:v})} options={cats.filter(c=>c!=="all").map(c=>({value:c,label:c}))}/>
        <Select label="Emoji" value={nf.img} onChange={v=>setNf({...nf,img:v})} options={["📦","🎪","🪑","💺","🔊","📺","💡","🎭","🏳️","🔥","⚡"].map(e=>({value:e,label:e}))}/>
        <Input label="Stock (unidades)" type="number" value={nf.stock} onChange={v=>setNf({...nf,stock:+v})}/>
        <Input label="Coste adquisición (€/u)" type="number" value={nf.acquiredCost} onChange={v=>setNf({...nf,acquiredCost:+v})}/>
        <Input label="Precio alquiler (€)" type="number" value={nf.rentalPrice} onChange={v=>setNf({...nf,rentalPrice:+v})}/>
        <Select label="Unidad alquiler" value={nf.rentalUnit} onChange={v=>setNf({...nf,rentalUnit:v})} options={[{value:"hora",label:"Por hora"},{value:"día",label:"Por día"},{value:"semana",label:"Por semana"},{value:"evento",label:"Por evento"}]}/>
        <Input label="Ubicación" value={nf.location} onChange={v=>setNf({...nf,location:v})}/>
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:14}}><Btn onClick={()=>setShowAdd(false)}>Cancelar</Btn><Btn primary onClick={doAdd} disabled={!nf.name}>Añadir Producto</Btn></div>
    </Modal>

    {/* Modal: Rental */}
    <Modal open={!!showRental} onClose={()=>setShowRental(null)} title={`🔑 Alquilar: ${showRental?.name||""}`}>
      {showRental&&<div>
        <div style={{background:"#EFF6FF",borderRadius:8,padding:12,marginBottom:12}}>
          <div style={{fontSize:13,fontWeight:600}}>{showRental.img} {showRental.name}</div>
          <div style={{fontSize:12,color:C.txtL}}>Disponibles: {showRental.available} · Precio: €{showRental.rentalPrice}/{showRental.rentalUnit}</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <Select label="Asignar a empleado" value={rentalForm.assignTo} onChange={v=>setRentalForm({...rentalForm,assignTo:v})} options={[{value:"",label:"— Seleccionar —"},...emps.filter(e=>e.status==="active").map(e=>({value:String(e.id),label:e.name}))]}/>
          <Input label="Evento / Motivo" value={rentalForm.event} onChange={v=>setRentalForm({...rentalForm,event:v})} placeholder="Boda García, Obra X..."/>
          <Input label={`Días de alquiler`} type="number" value={rentalForm.days} onChange={v=>setRentalForm({...rentalForm,days:Math.max(1,+v)})}/>
          <Select label="Estado antes de entrega" value={rentalForm.condBefore} onChange={v=>setRentalForm({...rentalForm,condBefore:v})} options={[{value:"excellent",label:"Excelente"},{value:"good",label:"Bueno"},{value:"fair",label:"Regular"}]}/>
          <div style={{background:"#F0FDF4",borderRadius:8,padding:12,textAlign:"center"}}>
            <div style={{fontSize:11,color:C.txtL}}>Coste total alquiler</div>
            <div style={{fontSize:24,fontWeight:800,color:C.ok}}>€{(showRental.rentalPrice*rentalForm.days).toFixed(2)}</div>
            <div style={{fontSize:10,color:C.txtL}}>€{showRental.rentalPrice} × {rentalForm.days} {showRental.rentalUnit}(s)</div>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:14}}><Btn onClick={()=>setShowRental(null)}>Cancelar</Btn><Btn primary onClick={()=>doRental(showRental)}>✅ Confirmar Alquiler</Btn></div>
      </div>}
    </Modal>

    {/* Modal: Detail */}
    <Modal open={!!showDetail} onClose={()=>setShowDetail(null)} title={`📋 Ficha: ${showDetail?.name||""}`} wide>
      {showDetail&&<div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>SKU</div><div style={{fontSize:14,fontWeight:600,fontFamily:"monospace"}}>{showDetail.sku}</div></div>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>Categoría</div><div style={{fontSize:14,fontWeight:600}}>{showDetail.cat}</div></div>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>Estado</div><Badge color={showDetail.condition==="excellent"?"green":"blue"}>{showDetail.condition}</Badge></div>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>Stock total</div><div style={{fontSize:18,fontWeight:700}}>{showDetail.stock}</div></div>
          <div style={{background:"#D1FAE5",padding:12,borderRadius:8}}><div style={{fontSize:10,color:"#065F46"}}>Disponibles</div><div style={{fontSize:18,fontWeight:700,color:C.ok}}>{showDetail.available}</div></div>
          <div style={{background:"#FEF3C7",padding:12,borderRadius:8}}><div style={{fontSize:10,color:"#92400E"}}>En alquiler</div><div style={{fontSize:18,fontWeight:700,color:C.warn}}>{showDetail.rented}</div></div>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>Ubicación</div><div style={{fontSize:13,fontWeight:600}}>{showDetail.location}</div></div>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>Asignado a</div><div style={{fontSize:13,fontWeight:600}}>{showDetail.assignedTo||"—"}</div></div>
          <div style={{background:"#F9FAFB",padding:12,borderRadius:8}}><div style={{fontSize:10,color:C.txtL}}>Evento</div><div style={{fontSize:13,fontWeight:600}}>{showDetail.assignedEvent||"—"}</div></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div style={{background:"linear-gradient(135deg,#0F2B46,#1B5E94)",borderRadius:10,padding:16,color:"#fff"}}>
            <div style={{fontSize:11,opacity:.6}}>💰 Rentabilidad desde adquisición</div>
            <div style={{fontSize:11,opacity:.5,marginTop:2}}>Adquirido: {showDetail.acquiredDate}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:10}}>
              <div><div style={{fontSize:10,opacity:.5}}>Coste total</div><div style={{fontSize:16,fontWeight:700}}>€{(showDetail.acquiredCost*showDetail.stock).toLocaleString()}</div></div>
              <div><div style={{fontSize:10,opacity:.5}}>Ingresos total</div><div style={{fontSize:16,fontWeight:700,color:"#4ADE80"}}>€{showDetail.totalRevenue.toLocaleString()}</div></div>
              <div><div style={{fontSize:10,opacity:.5}}>Nº alquileres</div><div style={{fontSize:16,fontWeight:700}}>{showDetail.totalRentals}</div></div>
              <div><div style={{fontSize:10,opacity:.5}}>ROI</div><div style={{fontSize:16,fontWeight:700,color:showDetail.totalRevenue>showDetail.acquiredCost*showDetail.stock?"#4ADE80":"#FCA5A5"}}>{((showDetail.totalRevenue-showDetail.acquiredCost*showDetail.stock)/(showDetail.acquiredCost*showDetail.stock)*100).toFixed(0)}%</div></div>
            </div>
            <div style={{marginTop:8,padding:"6px 0",borderTop:"1px solid rgba(255,255,255,.1)"}}><div style={{fontSize:10,opacity:.5}}>Beneficio neto</div><div style={{fontSize:20,fontWeight:800,color:showDetail.totalRevenue>showDetail.acquiredCost*showDetail.stock?"#4ADE80":"#FCA5A5"}}>€{(showDetail.totalRevenue-showDetail.acquiredCost*showDetail.stock).toLocaleString()}</div></div>
          </div>
          <div style={{background:"#F9FAFB",borderRadius:10,padding:16}}>
            <div style={{fontSize:12,fontWeight:600,marginBottom:8}}>Precio Alquiler</div>
            <div style={{fontSize:28,fontWeight:800,color:C.acc}}>€{showDetail.rentalPrice}<span style={{fontSize:14,fontWeight:500,color:C.txtL}}>/{showDetail.rentalUnit}</span></div>
            <div style={{marginTop:10,display:"flex",flexDirection:"column",gap:4}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span>1 día</span><span style={{fontWeight:600}}>€{showDetail.rentalPrice}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span>3 días</span><span style={{fontWeight:600}}>€{(showDetail.rentalPrice*3).toFixed(2)}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span>1 semana</span><span style={{fontWeight:600}}>€{(showDetail.rentalPrice*7*.9).toFixed(2)} <span style={{color:C.ok,fontSize:10}}>(-10%)</span></span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><span>1 mes</span><span style={{fontWeight:600}}>€{(showDetail.rentalPrice*30*.75).toFixed(2)} <span style={{color:C.ok,fontSize:10}}>(-25%)</span></span></div>
            </div>
          </div>
        </div>
      </div>}
    </Modal>
  </div>;
};

/* ═══════════════════════════════════════════════
   FLOATING ASSISTANT — burbuja contextual fija
   ═══════════════════════════════════════════════ */
const FloatingAssistant = ({page}) => {
  const [open,setOpen]=useState(false);
  const [msgs,setMsgs]=useState([]);
  const [input,setInput]=useState("");
  const [typing,setTyping]=useState(false);

  const pageCtx={
    dashboard:{title:"Dashboard",tip:"Aquí ves las estadísticas generales de tu empresa. Haz clic en las tarjetas de empleados, tareas o vehículos para ir a esas secciones. Los gráficos muestran asistencia semanal, horas trabajadas y distribución por departamento.",quick:["¿Qué veo en el dashboard?","¿Cómo interpreto los gráficos?","¿Cómo accedo a los sectores?"]},
    fichaje:{title:"Fichaje",tip:"El fichaje solo funciona desde el MÓVIL del trabajador. Aquí ves el estado de los fichajes de hoy. Cada empleado necesita: PIN 4 dígitos + estar dentro de 50m (geofencing) + dispositivo verificado.",quick:["¿Por qué solo desde móvil?","¿Qué es el geofencing?","¿Qué pasa si olvido el PIN?"]},
    employees:{title:"Empleados",tip:"Gestiona tu equipo completo. Usa '+ Nuevo Empleado' para añadir. Filtra por estado (activo/vacaciones/baja). Haz clic en editar para modificar datos o en eliminar para dar de baja.",quick:["¿Cómo añado un empleado?","¿Cómo le asigno un dispositivo?","¿Cómo filtro por estado?"]},
    tasks:{title:"Tareas",tip:"Crea y asigna tareas a empleados. Usa '+ Nueva Tarea' para crear. Filtra por prioridad o estado. Marca como completada con el ✓. Elimina con la papelera.",quick:["¿Cómo creo una tarea?","¿Cómo asigno prioridad?","¿Cómo marco como completada?"]},
    shifts:{title:"Turnos Partidos",tip:"Configura horarios de mañana y tarde para cada empleado. El sistema calcula las horas extra automáticamente cuando superan las 8h diarias. Edita los campos de hora directamente.",quick:["¿Cómo cambio un turno?","¿Cómo se calculan horas extra?","¿Qué es turno partido?"]},
    calendar:{title:"Calendario",tip:"Vista mensual con festivos, vacaciones y bajas marcados. Los días con eventos aparecen destacados. Navega entre meses con las flechas.",quick:["¿Cómo veo festivos?","¿Cómo navego entre meses?","¿Dónde creo ausencias?"]},
    holidays:{title:"Festivos",tip:"Gestiona festivos, vacaciones, bajas, días personales y descansos. Usa '+ Nuevo' para crear. Marca como recurrente si se repite cada año. 'Aplica a todos' lo asigna a toda la empresa.",quick:["¿Cómo añado un festivo?","¿Qué tipos hay?","¿Cómo hago recurrente?"]},
    payroll:{title:"Nóminas",tip:"Muestra la nómina de cada empleado: salario base, horas extra, bonos, IRPF %, SS %, y el neto resultante. Los estados pueden ser borrador, pendiente o enviada.",quick:["¿Cómo se calcula el neto?","¿Cómo envío una nómina?","¿Puedo exportar?"]},
    vehicles:{title:"Vehículos",tip:"Gestiona la flota de vehículos. Asígnalos a empleados, controla ITV, seguros y kilometraje. Usa '+ Nuevo' para añadir vehículos. Los estados son: disponible, en uso, mantenimiento.",quick:["¿Cómo asigno un vehículo?","¿Cómo veo la ITV?","¿Cómo registro km?"]},
    tools:{title:"Herramientas y EPIs",tip:"Registra herramientas con código QR y serial. Asígnalas a empleados. Controla el estado (excelente/bueno/regular). Categorías: Manual, Eléctrica, Neumática, Medición, Taller, EPI.",quick:["¿Cómo registro una herramienta?","¿Cómo asigno a un empleado?","¿Qué son los EPIs?"]},
    positions:{title:"Puestos de Trabajo",tip:"Define puestos con departamento, salario y requisitos. Cada puesto muestra cuántos empleados lo ocupan. Usa '+ Nuevo Puesto' para crear.",quick:["¿Cómo creo un puesto?","¿Cómo asigno requisitos?","¿Se vincula con nóminas?"]},
    deliveries:{title:"Entregas y Devoluciones",tip:"Sistema de doble confirmación: quien entrega y quien recibe deben confirmar. Muestra el estado del recurso en la entrega, km y notas. Los pendientes aparecen destacados.",quick:["¿Cómo funciona la doble confirmación?","¿Cómo confirmo una entrega?","¿Qué tipos de entrega hay?"]},
    devices:{title:"Dispositivos",tip:"Cada trabajador tiene UN SOLO dispositivo vinculado. Como admin puedes vincular, desvincular y bloquear dispositivos. El bloqueo impide fichar desde ese dispositivo.",quick:["¿Cómo vinculo un dispositivo?","¿Cómo bloqueo uno?","¿Por qué solo un dispositivo?"]},
    reminders:{title:"Recordatorios",tip:"Crea alarmas para fichaje, tareas, mantenimiento o caducidades. Configura canales (push, email, SMS), hora y si es recurrente. Asigna a empleados específicos.",quick:["¿Cómo creo un recordatorio?","¿Qué canales hay?","¿Puedo hacerlo recurrente?"]},
    inventory:{title:"Almacén / Alquiler",tip:"Gestiona todo el material: stock, quién lo tiene, dónde está, estado, y rentabilidad desde adquisición. Para alquilar: selecciona producto → 'Alquilar' → elige empleado/evento/días. Para devolver: botón 'Devolver'. La ficha detalle muestra ROI, ingresos y tabla de precios por duración.",quick:["¿Cómo alquilo material?","¿Cómo veo la rentabilidad?","¿Cómo devuelvo un producto?","¿Cómo veo quién tiene qué?"]},
    chat:{title:"Chat Interno",tip:"Mensajería entre compañeros del equipo. Selecciona un contacto a la izquierda y escribe tu mensaje. Los mensajes se encriptan de extremo a extremo.",quick:["¿Cómo envío un mensaje?","¿Es privado?","¿Puedo enviar archivos?"]},
    reports:{title:"Reportes",tip:"Gráficos de asistencia, productividad y horas extra. Descarga informes en CSV/PDF: fichaje, absentismo, nóminas, horas extra, auditoría RGPD, predictivo IA.",quick:["¿Qué informes puedo generar?","¿Cómo exporto en PDF?","¿Qué es el predictivo IA?"]},
    maps:{title:"Mapas",tip:"Visualiza la ubicación de los fichajes de tus empleados en el mapa. Los marcadores muestran el nombre y hora del último fichaje. El geofencing se muestra como un radio de 50m.",quick:["¿Qué muestran los marcadores?","¿Se rastrea en tiempo real?","¿Cumple el RGPD?"]},
    history:{title:"Historial 5 Años",tip:"Busca y exporta registros de los últimos 5 años. Filtra por año, empleado y tipo. Exporta en CSV. El RD 8/2019 obliga a conservar los registros de jornada 4 años.",quick:["¿Por qué 5 años?","¿Cómo exporto?","¿Qué registros se guardan?"]},
    sectors:{title:"Sectores",tip:"13 sectores especializados con módulos propios. Haz clic en cualquier sector para ver todos sus módulos, precios y KPIs. Cada sector tiene su configuración adaptada a la normativa del sector.",quick:["¿Cuántos sectores hay?","¿Puedo activar varios?","¿Cómo contrato un sector?"]},
    audit:{title:"Auditoría RGPD",tip:"Panel de cumplimiento legal. Los 10 checkpoints verifican: Art. 5 (minimización), Art. 6 (base jurídica), Art. 9 (sin biometría), Art. 13, 17, 20, 25 RGPD, RD 8/2019, LOPDGDD y Directiva UE. Los logs muestran todas las acciones auditadas.",quick:["¿Cumplimos el RGPD?","¿Qué muestran los logs?","¿Qué es Art. 9?"]},
    pricing:{title:"Planes y Precios",tip:"Configura tu plan en 4 pasos: 1) Elige sector, 2) Elige plan (Core/Completo/À la carte), 3) Selecciona módulos, 4) Revisa y contrata. Prueba gratis 14 días. Pago mensual o anual (-15%).",quick:["¿Cómo contrato?","¿Puedo probar gratis?","¿Cuánto cuesta?"]},
    settings:{title:"Configuración",tip:"Configura los datos de tu empresa (nombre, CIF, dirección), módulos activos, seguridad (SSL, encriptación, backups) y documentos legales (privacidad, ToS, RGPD).",quick:["¿Cómo cambio datos empresa?","¿Qué módulos tengo activos?","¿Cómo gestiono seguridad?"]},
    landing:{title:"Landing Page",tip:"La página pública de presentación de Mi Trabajo. Muestra características, precios y testimonios. Esta es la página que verán tus clientes potenciales.",quick:["¿Puedo personalizar?","¿Quién ve esta página?","¿Cómo edito precios?"]},
  };

  const getCtx=()=>{
    if(page.startsWith("sector-")){const s=SECTORS.find(x=>x.id===page.slice(7));return{title:s?.name||"Sector",tip:`Estás viendo ${s?.name}: ${s?.desc}. Aquí puedes ver todos los módulos disponibles (${(SECTOR_MODULES[page.slice(7)]||[]).length} módulos), precios por empleado y KPIs del sector. Haz clic en cualquier módulo para ver detalles.`,quick:["¿Cuántos módulos tiene?","¿Cómo contrato este sector?","¿Qué precio tiene?"]};}
    return pageCtx[page]||{title:"Mi Trabajo",tip:"Navega por el menú lateral para acceder a todas las funcionalidades.",quick:["¿Qué puedo hacer aquí?","¿Cómo funciona el fichaje?","¿Es legal?"]};
  };
  const ctx=getCtx();

  useEffect(()=>{
    setMsgs([{from:"bot",text:`📍 Estás en **${ctx.title}**. ${ctx.tip}`,ts:"auto"}]);
  },[page]);

  const findAnswer=(q)=>{
    const low=q.toLowerCase();
    if(low.includes("hola")||low.includes("buenas"))return`¡Hola! Estás en ${ctx.title}. ${ctx.tip}`;
    if(low.includes("ficha")||low.includes("fichar")||low.includes("fichaje"))return"El fichaje SOLO funciona desde la app MÓVIL del trabajador. Necesita: 1) PIN de 4 dígitos, 2) Estar dentro de 50m del centro (geofencing), 3) Dispositivo verificado. Desde escritorio solo se VISUALIZA. ➡️ Ve a 'Fichaje' en el menú.";
    if(low.includes("firma")||low.includes("firmar"))return"La firma digital SOLO se realiza desde el móvil del trabajador. Esto garantiza la identidad (dispositivo verificado + PIN + geolocalización). No es posible firmar desde escritorio por seguridad legal (RD 8/2019).";
    if(low.includes("almacén")||low.includes("almacen")||low.includes("alquil")||low.includes("stock")||low.includes("inventario"))return"El Almacén gestiona todo el material: stock, ubicación, quién lo tiene, estado y rentabilidad. Para alquilar: selecciona producto → 'Alquilar' → elige empleado/evento/días → se calcula precio automático. Para devolver: clic 'Devolver'. ➡️ Ve a 'Almacén / Alquiler' en el menú.";
    if(low.includes("rgpd")||low.includes("legal")||low.includes("biometr"))return"Mi Trabajo NO usa biometría (ni facial ni huellas). Cumplimos RGPD Art. 5, 6, 9, 13, 17, 20, 25, más RD 8/2019, LOPDGDD y Directiva UE. Solo PIN + geolocalización puntual + dispositivo verificado. ➡️ Ve a 'Auditoría RGPD' para ver el cumplimiento completo.";
    if(low.includes("nómina")||low.includes("nomina")||low.includes("salar"))return"Las nóminas muestran: salario base + horas extra + bonos − IRPF % − SS % = neto. Puedes cambiar estados (borrador/pendiente/enviada) y exportar. ➡️ Ve a 'Nóminas' en el menú.";
    if(low.includes("tarea"))return"Crea tareas con '+ Nueva Tarea'. Asigna empleado, prioridad (urgente/alta/media/baja), fecha límite. Marca completada con ✓. Filtra por estado. ➡️ Ve a 'Tareas' en el menú.";
    if(low.includes("emple")||low.includes("personal")||low.includes("trabaj"))return"Gestiona empleados: '+ Nuevo Empleado' para añadir. Edita datos, asigna puestos y dispositivos. Filtra por activo/vacaciones/baja. ➡️ Ve a 'Empleados' en el menú.";
    if(low.includes("vehículo")||low.includes("vehiculo")||low.includes("coche")||low.includes("furgon"))return"Gestiona la flota: asigna vehículos a empleados, controla ITV, seguros y km. Estados: disponible/en uso/mantenimiento. ➡️ Ve a 'Vehículos' en el menú.";
    if(low.includes("herramienta")||low.includes("epi"))return"Registra herramientas con QR y serial. Asigna a empleados. Categorías: Manual, Eléctrica, Neumática, Medición, Taller, EPI. ➡️ Ve a 'Herramientas' en el menú.";
    if(low.includes("sector")||low.includes("módulo")||low.includes("modulo"))return"Hay 13 sectores con 457 módulos en total. Cada sector tiene módulos especializados. Haz clic en un sector en el menú para ver sus módulos. ➡️ Ve a 'Sectores' o despliega la sección en el menú lateral.";
    if(low.includes("turno")||low.includes("horario"))return"Turnos partidos: configura mañana y tarde por empleado. Las horas extra se calculan automáticamente si superan 8h. ➡️ Ve a 'Turnos Partidos' en el menú.";
    if(low.includes("precio")||low.includes("plan")||low.includes("contrat"))return"3 planes: Core (€9/emp/mes), Sector Completo, o À la Carte (elige módulos). 14 días gratis. Pago mensual o anual (-15%). ➡️ Ve a 'Planes y Precios' en el menú.";
    if(low.includes("dispositivo")||low.includes("móvil")||low.includes("movil"))return"Cada trabajador tiene 1 dispositivo único vinculado. El admin puede vincular/desvincular/bloquear. El fichaje y la firma SOLO funcionan desde el dispositivo vinculado. ➡️ Ve a 'Dispositivos' en el menú.";
    if(low.includes("mapa")||low.includes("ubicac")||low.includes("gps"))return"El mapa muestra ubicación de fichajes (punto en tiempo, no rastreo continuo). Los marcadores indican nombre y hora. Geofencing: radio de 50m. ➡️ Ve a 'Mapas' en el menú.";
    if(low.includes("report")||low.includes("informe")||low.includes("export"))return"Reportes disponibles: fichaje, absentismo, nóminas, horas extra, auditoría RGPD, predictivo IA. Exporta en CSV/PDF. ➡️ Ve a 'Reportes' en el menú.";
    if(low.includes("entrega")||low.includes("devoluc"))return"Las entregas usan doble confirmación: quien entrega Y quien recibe deben confirmar. Se registra estado, km y notas. ➡️ Ve a 'Entregas' en el menú.";
    if(low.includes("ayuda"))return`Estás en ${ctx.title}. ${ctx.tip} ¿Necesitas ayuda con algo específico?`;
    return`Sobre ${ctx.title}: ${ctx.tip} Pregúntame sobre fichaje, almacén, nóminas, tareas, empleados, vehículos, RGPD, firma, sectores, precios...`;
  };

  const handleSend=()=>{
    if(!input.trim())return;
    const ts=new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});
    setMsgs(p=>[...p,{from:"user",text:input,ts}]);setInput("");setTyping(true);
    setTimeout(()=>{
      setMsgs(p=>[...p,{from:"bot",text:findAnswer(input),ts:new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}]);
      setTyping(false);
    },600+Math.random()*500);
  };

  return <>
    {/* Bubble */}
    <div onClick={()=>setOpen(!open)} style={{position:"fixed",bottom:20,right:16,width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,#E85D26,#F08050)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"0 6px 24px rgba(232,93,38,.4)",zIndex:10000,transition:"transform .2s"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
      {open?<X size={24} color="#fff"/>:<MessageSquare size={24} color="#fff"/>}
      {!open&&<span style={{position:"absolute",top:-2,right:-2,width:14,height:14,borderRadius:"50%",background:"#10B981",border:"2px solid #fff",fontSize:7,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff"}}>●</span>}
    </div>

    {/* Chat Panel */}
    {open&&<div style={{position:"fixed",bottom:90,right:12,width:"min(380px,calc(100vw - 24px))",height:"min(500px,calc(100vh - 120px))",borderRadius:16,background:"#fff",boxShadow:"0 20px 60px rgba(0,0,0,.2)",zIndex:10000,display:"flex",flexDirection:"column",overflow:"hidden",border:"1px solid #E5E7EB"}}>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#0F2B46,#1B5E94)",padding:"14px 16px",color:"#fff",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🤖</div>
        <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700}}>Asistente Mi Trabajo</div><div style={{fontSize:11,opacity:.7}}>📍 {ctx.title} — Te ayudo aquí</div></div>
        <div style={{width:8,height:8,borderRadius:"50%",background:"#4ADE80"}}/>
      </div>

      {/* Quick actions for this page */}
      <div style={{padding:"8px 12px",background:"#F9FAFB",borderBottom:"1px solid #E5E7EB",display:"flex",gap:4,flexWrap:"wrap"}}>
        {ctx.quick.map((q,i)=><button key={i} onClick={()=>{setInput(q);setTimeout(()=>{const ts=new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});setMsgs(p=>[...p,{from:"user",text:q,ts}]);setTyping(true);setTimeout(()=>{setMsgs(p=>[...p,{from:"bot",text:findAnswer(q),ts:new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}]);setTyping(false);setInput("");},600);},50)}} style={{padding:"4px 10px",borderRadius:99,border:"1px solid #E5E7EB",background:"#fff",fontSize:10,cursor:"pointer",color:C.priL,fontWeight:500,whiteSpace:"nowrap"}}>{q}</button>)}
      </div>

      {/* Messages */}
      <div style={{flex:1,overflowY:"auto",padding:12,display:"flex",flexDirection:"column",gap:8}}>
        {msgs.map((m,i)=><div key={i} style={{display:"flex",justifyContent:m.from==="user"?"flex-end":"flex-start"}}>
          <div style={{maxWidth:"85%",padding:"8px 12px",borderRadius:m.from==="user"?"12px 12px 2px 12px":"12px 12px 12px 2px",background:m.from==="user"?C.priL:"#F1F5F9",color:m.from==="user"?"#fff":C.txt}}>
            <div style={{fontSize:12,lineHeight:1.5,whiteSpace:"pre-wrap"}}>{m.text.replace(/\*\*([^*]+)\*\*/g,"$1")}</div>
          </div>
        </div>)}
        {typing&&<div style={{display:"flex"}}><div style={{padding:"8px 12px",borderRadius:"12px 12px 12px 2px",background:"#F1F5F9",fontSize:12,color:C.txtL}}>●●●</div></div>}
      </div>

      {/* Input */}
      <div style={{padding:"10px 12px",borderTop:"1px solid #E5E7EB",display:"flex",gap:6}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")handleSend()}} placeholder="Pregúntame sobre esta página..." style={{flex:1,padding:"8px 12px",borderRadius:10,border:"1px solid #E5E7EB",fontSize:12,outline:"none"}}/>
        <button onClick={handleSend} style={{width:36,height:36,borderRadius:10,border:"none",background:C.acc,color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Send size={14}/></button>
      </div>
    </div>}
  </>;
};

const AuditPage = () => <div style={{padding:"20px 24px"}}>
  <div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
    <SC icon={Shield} label="RGPD" value="✓ Cumple" color={C.ok}/><SC icon={Database} label="Logs" value="12,450" color={C.info}/><SC icon={Lock} label="Encriptación" value="AES-256" color={C.priL}/><SC icon={FileCheck} label="Consentimientos" value="48/48" color={C.ok}/>
  </div>
  <Card style={{padding:20,marginBottom:16}}><Section title="⚖️ Cumplimiento Legal RGPD"><div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>{[
    {t:"Art. 5 RGPD — Minimización datos",d:"✅ Sin biometría. Solo PIN + geolocalización puntual",ok:true},
    {t:"Art. 6 RGPD — Base jurídica",d:"✅ Interés legítimo + obligación legal (RD 8/2019)",ok:true},
    {t:"Art. 9 RGPD — Datos sensibles",d:"✅ NO se tratan datos biométricos de ningún tipo",ok:true},
    {t:"Art. 13 RGPD — Información",d:"✅ Política de privacidad completa",ok:true},
    {t:"Art. 17 RGPD — Derecho al olvido",d:"✅ Eliminación de datos implementada",ok:true},
    {t:"Art. 20 RGPD — Portabilidad",d:"✅ Exportación CSV/PDF disponible",ok:true},
    {t:"Art. 25 RGPD — Privacidad por diseño",d:"✅ Encriptación AES-256, logs auditables",ok:true},
    {t:"RD 8/2019 — Registro jornada",d:"✅ Registro diario obligatorio cumplido",ok:true},
    {t:"LOPDGDD — Ley Orgánica 3/2018",d:"✅ Adecuación al marco español",ok:true},
    {t:"Dir. UE 2003/88/CE — Jornada",d:"✅ Control máximo 48h semanales",ok:true},
  ].map((r,i)=><div key={i} style={{padding:12,background:r.ok?"#F0FDF4":"#FEF2F2",borderRadius:10,border:`1px solid ${r.ok?"#BBF7D0":"#FECACA"}`}}><div style={{fontSize:12,fontWeight:600,color:r.ok?"#166534":"#991B1B"}}>{r.t}</div><div style={{fontSize:11,color:C.txtL,marginTop:2}}>{r.d}</div></div>)}</div></Section></Card>
  <Card><div style={{padding:"12px 16px",borderBottom:"1px solid #E5E7EB"}}><h3 style={{fontSize:15,fontWeight:700,margin:0}}>Últimos Logs de Auditoría</h3></div>
    <div className="tbl-wrap"><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr><TH>Timestamp</TH><TH>Usuario</TH><TH>Acción</TH><TH>Entidad</TH><TH>IP</TH></tr></thead>
      <tbody>{[{ts:"11/02/2026 08:02:15",u:"María García",a:"time_entry.create",e:"Fichaje",ip:"192.168.1.45"},{ts:"11/02/2026 08:05:30",u:"Carlos Rodríguez",a:"vehicle.checkout",e:"Vehículo",ip:"192.168.1.52"},{ts:"11/02/2026 08:12:00",u:"Admin",a:"task.create",e:"Tarea",ip:"192.168.1.1"},{ts:"11/02/2026 08:15:22",u:"Pedro Sánchez",a:"time_entry.create",e:"Fichaje",ip:"192.168.1.48"},{ts:"11/02/2026 08:20:45",u:"Admin",a:"absence.create",e:"Baja",ip:"192.168.1.1"}].map((l,i)=><tr key={i} style={{borderBottom:"1px solid #F3F4F6"}}><TD style={{fontSize:11,fontVariantNumeric:"tabular-nums"}}>{l.ts}</TD><TD style={{fontSize:12}}>{l.u}</TD><TD><Badge color="blue">{l.a}</Badge></TD><TD style={{fontSize:12}}>{l.e}</TD><TD style={{fontSize:11,color:C.txtL}}>{l.ip}</TD></tr>)}</tbody>
    </table>
    </div>
  </Card>
</div>;

const SettingsPage = () => <div style={{padding:"20px 24px"}}>
  <h3 style={{fontSize:17,fontWeight:700,margin:"0 0 16px"}}>Configuración</h3>
  <div className="rg2x1" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
    <Card style={{padding:20}}><h4 style={{fontSize:15,fontWeight:600,margin:"0 0 12px"}}>🏢 Datos Empresa</h4><div style={{display:"flex",flexDirection:"column",gap:10}}><Input label="Nombre" value="Sonhidal S.L." onChange={()=>{}}/><Input label="CIF" value="B04123456" onChange={()=>{}}/><Input label="Dirección" value="Ctra. Ronda 215, 04005 Almería" onChange={()=>{}}/><Input label="Email facturación" value="admin@sonhidal.es" onChange={()=>{}}/><Btn primary icon={Save} onClick={()=>alert("✅ Datos guardados correctamente (demo)")}>Guardar</Btn></div></Card>
    <Card style={{padding:20}}><h4 style={{fontSize:15,fontWeight:600,margin:"0 0 12px"}}>⚙️ Módulos Activos</h4><div style={{display:"flex",flexDirection:"column",gap:6}}>{SECTORS.slice(0,6).map(s=><div key={s.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 0"}}><span style={{fontSize:13}}>{s.icon} {s.name}</span><Badge color="green">Activo</Badge></div>)}</div></Card>
    <Card style={{padding:20}}><h4 style={{fontSize:15,fontWeight:600,margin:"0 0 12px"}}>🔐 Seguridad</h4><div style={{display:"flex",flexDirection:"column",gap:8}}>{["SSL/TLS activo","Encriptación AES-256","Backup diario automático","RBAC configurado","Logs auditoría activos"].map((s,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:13}}><CheckCircle size={14} color={C.ok}/>{s}</div>)}</div></Card>
    <Card style={{padding:20}}><h4 style={{fontSize:15,fontWeight:600,margin:"0 0 12px"}}>📄 Legal</h4><div style={{display:"flex",flexDirection:"column",gap:8}}>{["Política de Privacidad","Términos de Servicio","Consentimiento RGPD","Derecho al olvido","Portabilidad datos"].map((s,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:13}}><FileCheck size={14} color={C.ok}/>{s}</div>)}</div></Card>
  </div>
</div>;

const LandingPage = ({go}) => <div style={{padding:"20px 24px"}}>
  <div style={{background:"linear-gradient(135deg,#0F2B46,#1B5E94)",borderRadius:16,padding:"40px 32px",color:"#fff",textAlign:"center",marginBottom:20}}>
    <div style={{width:50,height:50,borderRadius:12,background:"linear-gradient(135deg,#E85D26,#F08050)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:"#fff",fontSize:18,margin:"0 auto 16px"}}>MT</div>
    <h1 style={{fontSize:32,fontWeight:800,margin:"0 0 8px"}}>Mi Trabajo</h1>
    <p style={{fontSize:16,opacity:.8,margin:"0 0 4px"}}>SaaS de Gestión de RRHH Multi-Sector</p>
    <p style={{fontSize:13,opacity:.5}}>13 sectores · 457 módulos · 100% RGPD · Sin biometría · Firma solo móvil</p>
  </div>
  <Section title="✨ Características"><div className="rg4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>{[{i:"🕐",t:"Fichaje Legal",d:"PIN + Geolocalización 50m. Sin reconocimiento facial."},{i:"📊",t:"Dashboards",d:"Empresa y trabajador con métricas en tiempo real"},{i:"🗓️",t:"Turnos Partidos",d:"Mañana/tarde con cálculo automático horas extra"},{i:"💰",t:"Nóminas 4.0",d:"IRPF, SS, complementos, anticipos, modelos fiscales"},{i:"🚗",t:"Flota y Herramientas",d:"Asignación, ITV, mantenimiento, QR"},{i:"📋",t:"Tareas",d:"Asignación, seguimiento, notificaciones"},{i:"🔒",t:"RGPD Compliant",d:"Sin biometría. Art. 5, 9, 17 RGPD cumplidos"},{i:"🏭",t:"13 Sectores",d:"Taller, Hotel, Transporte, Retail, Aviación..."}].map((f,i)=><Card key={i} style={{padding:16}}><div style={{fontSize:24,marginBottom:8}}>{f.i}</div><h4 style={{fontSize:14,fontWeight:700,margin:"0 0 4px"}}>{f.t}</h4><p style={{fontSize:11,color:C.txtL,margin:0}}>{f.d}</p></Card>)}</div></Section>
  <Section title="💰 Precios"><div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{[{n:"Basic",p:"9€",d:"/empleado/mes",f:["Core RRHH","Fichaje + Geofencing","Chat interno","Nóminas básicas"]},{n:"Pro",p:"15€",d:"/empleado/mes",f:["Todo de Basic","Módulos sectoriales","Reportes avanzados","API acceso","Soporte prioritario"],pop:true},{n:"Enterprise",p:"25€",d:"/empleado/mes",f:["Todo de Pro","White-label","IA predictiva","Blockchain evidencias","SLA 99.9%"]}].map((pl,i)=><Card key={i} style={{padding:20,border:pl.pop?`2px solid ${C.acc}`:"1px solid #E5E7EB"}}>{pl.pop&&<Badge color="orange">Más popular</Badge>}<h3 style={{fontSize:20,fontWeight:700,margin:"8px 0 0"}}>{pl.n}</h3><div style={{margin:"8px 0 12px"}}><span style={{fontSize:28,fontWeight:800,color:C.pri}}>{pl.p}</span><span style={{fontSize:13,color:C.txtL}}>{pl.d}</span></div>{pl.f.map((f,j)=><div key={j} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",fontSize:12}}><CheckCircle size={13} color={C.ok}/>{f}</div>)}<Btn primary style={{width:"100%",marginTop:12,justifyContent:"center"}} onClick={()=>go("pricing")}>Empezar</Btn></Card>)}</div></Section>
  <Section title="💬 Testimonios"><div className="rg3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>{[{n:"Taller García",t:"El fichaje con PIN y geolocalización funciona perfecto. Sin problemas legales.",s:5},{n:"TransLog Almería",t:"Gestión de flotas increíble. Ahorramos 20h/semana en administración.",s:5},{n:"Hotel Costa Sol",t:"Los módulos sectoriales son exactamente lo que necesitábamos.",s:4}].map((t,i)=><Card key={i} style={{padding:16}}><div style={{display:"flex",gap:2,marginBottom:8}}>{Array.from({length:t.s}).map((_,j)=><Star key={j} size={14} fill="#F59E0B" color="#F59E0B"/>)}</div><p style={{fontSize:12,color:C.txt,margin:"0 0 8px",fontStyle:"italic"}}>"{t.t}"</p><div style={{fontSize:12,fontWeight:600,color:C.priL}}>— {t.n}</div></Card>)}</div></Section>
</div>;

/* ═══════════════════════════════════════════════
   MAIN APP — ROUTES ALL 230 FUNCTIONS
   ═══════════════════════════════════════════════ */
export default function App() {
  const [page,setPage]=useState("dashboard");
  const [col,setCol]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [isMobile,setIsMobile]=useState(typeof window!=="undefined"&&window.innerWidth<768);
  const [emps,setEmps]=useState(initEmployees);
  const [tasks,setTasks]=useState(initTasks);
  const [vehs,setVehs]=useState(initVehicles);
  const [tools,setTools]=useState(initTools);
  const [positions,setPositions]=useState(initPositions);
  const [holidays,setHolidays]=useState(initHolidays);
  const [deliveries,setDeliveries]=useState(initDeliveries);
  const [reminders,setReminders]=useState(initReminders);
  const [inventory,setInventory]=useState(initInventory);

  const go=useCallback((p)=>{setPage(p);setMobileOpen(false);},[]);
  useEffect(()=>{const h=()=>{setIsMobile(window.innerWidth<768);if(window.innerWidth>=768)setMobileOpen(false)};window.addEventListener("resize",h);return()=>window.removeEventListener("resize",h)},[]);

  const titles={
    dashboard:["Dashboard Empresa","Estadísticas generales · Gestión empleados · Reportes · Recursos"],
    fichaje:["Fichaje","PIN + Geofencing 50m + Dispositivo · Sin biometría · Cumple RGPD"],
    employees:["Gestión de Empleados",`${emps.length} empleados · CRUD completo`],
    tasks:["Gestión de Tareas",`${tasks.length} tareas · Asignación y seguimiento`],
    shifts:["Turnos Partidos","Mañana/Tarde · Cálculo horas extra automático"],
    calendar:["Calendario Corporativo","Eventos, vacaciones, bajas y festivos"],
    holidays:["Festivos y Días Especiales","Gestión de festivos, vacaciones, descansos, bajas"],
    payroll:["Nóminas","Salarios, IRPF, SS, complementos, anticipos"],
    vehicles:["Vehículos",`${vehs.length} vehículos · Asignación, ITV, seguros`],
    tools:["Herramientas y EPIs",`${tools.length} herramientas · QR, asignación, mantenimiento`],
    positions:["Puestos de Trabajo",`${positions.length} puestos · Requisitos y salarios`],
    deliveries:["Entregas y Devoluciones","Confirmación doble · Historial completo"],
    devices:["Dispositivos","1 dispositivo único por trabajador · Bloqueo por jefe"],
    reminders:["Recordatorios y Alarmas","Fichaje, tareas, mantenimiento · Push, email, SMS"],
    inventory:["Almacén / Inventario / Alquiler","Stock, ubicación, estado, rentabilidad, eventos"],
    chat:["Chat Interno","Mensajería encriptada del equipo"],
    reports:["Reportes y Análisis","Asistencia, productividad, horas extra, predictivo"],
    maps:["Mapas","Geolocalización fichajes · Historial ubicaciones"],
    history:["Historial 5 Años","Búsqueda y exportación de registros"],
    agrocontrol:["AgroControl","Gestión integral agricultura · Almería · 36 módulos"],
    sectors:["Módulos Sectoriales","13 sectores · 457 módulos"],
    "admin-users":["Admin: Usuarios","Gestión de roles y permisos"],
    "admin-payroll":["Admin: Nóminas","Configuración avanzada de nóminas"],
    audit:["Auditoría y RGPD","Logs, cumplimiento legal, consentimientos"],
    pricing:["Planes y Precios","Configura tu plan por sector y módulos"],
    settings:["Configuración","Empresa, módulos, seguridad, legal"],
    landing:["Landing Page","Presentación, características, precios, testimonios"],
  };

  const getTitle=()=>{
    if(page.startsWith("sector-")){const s=SECTORS.find(x=>x.id===page.slice(7));return[s?.name||"Sector",`${s?.desc} — ${s?.m} módulos`]}
    return titles[page]||["Mi Trabajo",""];
  };
  const [t,sub]=getTitle();

  const render=()=>{
    if(page==="agrocontrol")return <AgroControlPage go={go}/>;
    if(page.startsWith("sector-"))return <SectorDetail id={page.slice(7)} go={go}/>;
    switch(page){
      case "dashboard":return <DashboardPage go={go} emps={emps} tasks={tasks} vehs={vehs}/>;
      case "fichaje":return <FichajePage emps={emps} setEmps={setEmps}/>;
      case "employees":return <EmployeesPage emps={emps} setEmps={setEmps} positions={positions}/>;
      case "tasks":return <TasksPage tasks={tasks} setTasks={setTasks} emps={emps}/>;
      case "shifts":return <ShiftsPage emps={emps}/>;
      case "calendar":return <CalendarPage holidays={holidays}/>;
      case "holidays":return <HolidaysPage holidays={holidays} setHolidays={setHolidays}/>;
      case "payroll":return <PayrollPage emps={emps}/>;
      case "vehicles":return <VehiclesPage vehs={vehs} setVehs={setVehs} emps={emps}/>;
      case "tools":return <ToolsPage tools={tools} setTools={setTools} emps={emps}/>;
      case "positions":return <PositionsPage positions={positions} setPositions={setPositions} emps={emps}/>;
      case "deliveries":return <DeliveriesPage deliveries={deliveries} setDeliveries={setDeliveries}/>;
      case "devices":return <DevicesPage emps={emps} setEmps={setEmps}/>;
      case "reminders":return <RemindersPage reminders={reminders} setReminders={setReminders} emps={emps}/>;
      case "inventory":return <InventoryPage inventory={inventory} setInventory={setInventory} emps={emps}/>;
      case "chat":return <ChatPage/>;
      case "reports":return <ReportsPage/>;
      case "maps":return <MapsPage/>;
      case "history":return <HistoryPage/>;
      case "sectors":return <SectorsPage go={go}/>;
      case "admin-users":return <EmployeesPage emps={emps} setEmps={setEmps} positions={positions}/>;
      case "admin-payroll":return <PayrollPage emps={emps}/>;
      case "audit":return <AuditPage/>;
      case "pricing":return <PricingPage go={go}/>;
      case "settings":return <SettingsPage/>;
      case "landing":return <LandingPage go={go}/>;
      default:return <DashboardPage go={go} emps={emps} tasks={tasks} vehs={vehs}/>;
    }
  };

  return <div style={{display:"flex",height:"100vh",width:"100vw",background:C.bg,fontFamily:"'Segoe UI',system-ui,-apple-system,sans-serif",overflow:"hidden",position:"relative"}}>
    <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}*{box-sizing:border-box;margin:0}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#CBD5E1;border-radius:99px}input::placeholder{color:#9CA3AF}select{cursor:pointer}
.tbl-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}
.tbl-wrap table{min-width:600px}
@media(max-width:1024px){.rg4,.rg5{grid-template-columns:repeat(2,1fr)!important}.rg3{grid-template-columns:1fr 1fr!important}.rg2x1,.rg-sect3,.rg-price3{grid-template-columns:1fr!important}}
@media(max-width:640px){.rg4,.rg5,.rg3,.rg2{grid-template-columns:1fr!important}.rg2x1,.rg-sect3,.rg-price3,.rg-mod2{grid-template-columns:1fr!important}.mob-pad{padding:12px 10px!important}}
@media(max-width:768px){.hide-mob{display:none!important}}
`}</style>
    {isMobile
      ?<Sidebar page={page} go={go} col={false} setCol={setCol} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>
      :<Sidebar page={page} go={go} col={col} setCol={setCol}/>
    }
    <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,height:"100vh",overflow:"hidden"}}>
      <Header title={t} sub={sub} onMenu={isMobile?()=>setMobileOpen(o=>!o):null}/>
      <div style={{flex:1,overflowY:"auto",overflowX:"hidden",WebkitOverflowScrolling:"touch"}}>{render()}</div>
    </div>
    <FloatingAssistant page={page}/>
  </div>;
}
