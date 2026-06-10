exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body);
    const data = body.payload?.data || {};
 
    const notionData = {
      parent: { database_id: process.env.NOTION_DB_ID },
      properties: {
        Nombre: {
          title: [{ text: { content: data.nombre || 'Sin nombre' } }]
        },
        Email: {
          email: data.email || ''
        },
        Servicio: {
          rich_text: [{ text: { content: data.servicio || '' } }]
        },
        Presupuesto: {
          rich_text: [{ text: { content: data.presupuesto || '' } }]
        },
        Mensaje: {
          rich_text: [{ text: { content: data.mensaje || '' } }]
        }
      }
    };
 
    await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28'
      },
      body: JSON.stringify(notionData)
    });
 
    return { statusCode: 200 };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: err.message };
  }
};
