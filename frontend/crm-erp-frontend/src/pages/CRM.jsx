import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, Mail, Download, Loader2 } from 'lucide-react';
import api from '../api/axios';

const CRM = () => {
  const [columns, setColumns] = useState({
    "New Lead": { id: "New Lead", title: "New Leads", items: [] },
    "Site Visit": { id: "Site Visit", title: "Site Visits", items: [] },
    "Negotiation": { id: "Negotiation", title: "Negotiation", items: [] },
    "Token Paid": { id: "Token Paid", title: "Token Paid", items: [] },
    "Closed Won": { id: "Closed Won", title: "Closed Won", items: [] },
  });

  const [sendingEmailId, setSendingEmailId] = useState(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await api.get('/leads/');
      const leads = res.data;
      const newColumns = { ...columns };
      Object.keys(newColumns).forEach(key => newColumns[key].items = []);
      leads.forEach(lead => {
        if (newColumns[lead.stage]) {
          newColumns[lead.stage].items.push(lead);
        }
      });
      setColumns(newColumns);
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    const { source, destination } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      const [removed] = sourceItems.splice(source.index, 1);
      
      destItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: { ...sourceColumn, items: sourceItems },
        [destination.droppableId]: { ...destColumn, items: destItems }
      });

      try {
        await api.put(`/leads/${removed.id}/stage?new_stage=${destination.droppableId}`);
      } catch (error) {
        console.error("Failed to update lead stage", error);
        fetchLeads();
      }
    }
  };

  const addDemoLead = async () => {
    const names = ["Rajesh Kumar", "Amit Patel", "Sneha Gupta", "Vikram Singh"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    try {
      await api.post('/leads/', {
        name: randomName,
        email: "your-email@gmail.com", // TIP: Change this to your own email to test receiving it!
        phone: "9876543210",
        budget: 5000000 + Math.random() * 2000000,
        status: "Hot",
        stage: "New Lead"
      });
      fetchLeads();
    } catch (error) {
      console.error("Failed to add lead", error);
    }
  };

  const handleSendEmail = async (item) => {
    setSendingEmailId(item.id);
    try {
      await api.post(`/deals/${item.id}/email`);
      alert(`Invoice sent to ${item.email}!`);
    } catch (error) {
      console.error("Email failed", error);
      alert("Failed to send email. Check backend logs.");
    } finally {
      setSendingEmailId(null);
    }
  };

  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-serif font-bold text-vault-gold tracking-wide">Sales Pipeline</h1>
        
        <button 
          onClick={addDemoLead}
          className="flex items-center px-5 py-2.5 bg-vault-gold text-black text-sm font-semibold tracking-wide rounded hover:bg-white transition-all duration-300"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Lead
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 h-[calc(100vh-220px)]">
        <DragDropContext onDragEnd={onDragEnd}>
          {Object.entries(columns).map(([columnId, column]) => (
            <div key={columnId} className="flex-shrink-0 w-80 flex flex-col bg-vault-card rounded-xl border border-vault-border max-h-full">
              <div className="p-4 border-b border-vault-border flex items-center justify-between">
                <h2 className="font-serif text-white tracking-wide">{column.title}</h2>
                <span className="bg-vault-bg text-vault-gold px-2 py-0.5 rounded text-xs font-medium border border-vault-border">
                  {column.items.length}
                </span>
              </div>
              
              <Droppable droppableId={columnId}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`p-3 flex-1 overflow-y-auto transition-colors scrollbar-thin ${
                      snapshot.isDraggingOver ? 'bg-white/5' : ''
                    }`}
                  >
                    {column.items.map((item, index) => (
                      <Draggable key={item.id.toString()} draggableId={item.id.toString()} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`bg-vault-bg p-4 mb-3 rounded border border-vault-border hover:border-vault-gold transition-all group ${
                              snapshot.isDragging ? 'shadow-[0_0_15px_rgba(201,169,110,0.3)] border-vault-gold rotate-2' : ''
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="font-medium text-white group-hover:text-vault-gold transition-colors">
                                {item.name}
                              </h3>
                              <span className={`w-2 h-2 rounded-full ${item.status === 'Hot' ? 'bg-red-500' : 'bg-blue-500'}`} />
                            </div>
                            <p className="text-xs text-vault-muted mb-3">{item.email}</p>
                            <div className="flex items-center justify-between pt-3 border-t border-vault-border">
                              <span className="text-xs font-semibold text-vault-gold">
                                ₹{(item.budget / 100000).toFixed(1)}L
                              </span>
                              <div className="text-xs text-vault-muted">
                                {new Date(item.created_at || Date.now()).toLocaleDateString()}
                              </div>
                            </div>
                            
                            {/* ACTION BUTTONS (Only for Closed Won) */}
                            {columnId === 'Closed Won' && (
                              <div className="mt-3 grid grid-cols-2 gap-2">
                                <button 
                                  onClick={() => window.open(`http://localhost:8000/deals/${item.id}/invoice`, '_blank')}
                                  className="flex items-center justify-center px-2 py-1.5 bg-vault-bg border border-vault-border hover:border-vault-gold text-vault-muted hover:text-white text-[10px] font-medium rounded transition-all"
                                >
                                  <Download className="w-3 h-3 mr-1" />
                                  PDF
                                </button>
                                <button 
                                  onClick={() => handleSendEmail(item)}
                                  disabled={sendingEmailId === item.id}
                                  className="flex items-center justify-center px-2 py-1.5 bg-vault-gold text-black text-[10px] font-medium rounded hover:bg-white transition-all disabled:opacity-50"
                                >
                                  {sendingEmailId === item.id ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                  ) : (
                                    <>
                                      <Mail className="w-3 h-3 mr-1" />
                                      Email
                                    </>
                                  )}
                                </button>
                              </div>
                            )}

                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </DragDropContext>
      </div>
    </div>
  );
};

export default CRM;