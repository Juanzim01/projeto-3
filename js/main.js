\
    // main.js - SPA simples + validação de formulário
    const content = document.getElementById('content');
    const btnHome = document.getElementById('btnHome');
    const btnForm = document.getElementById('btnForm');

    btnHome.addEventListener('click', showHome);
    btnForm.addEventListener('click', showForm);

    function showHome(){
      content.innerHTML = `
        <section>
          <h2>Home</h2>
          <p>Esta é uma SPA simples. Seus dados ficando salvos no localStorage.</p>
          <p><strong>Usuários cadastrados:</strong></p>
          <ul id="userList"></ul>
          <button id="btnClear">Limpar usuários (localStorage)</button>
        </section>
      `;
      renderUsers();
      document.getElementById('btnClear').addEventListener('click', () => {
        clearUsuarios();
        renderUsers();
      });
    }

    function renderUsers(){
      const listEl = document.getElementById('userList');
      if(!listEl) return;
      const users = getUsuarios();
      if(users.length === 0){
        listEl.innerHTML = '<li>(nenhum usuário salvo)</li>';
        return;
      }
      listEl.innerHTML = users.map(u => `<li>${escapeHtml(u.nome)} — ${escapeHtml(u.email)}</li>`).join('');
    }

    function showForm(){
      content.innerHTML = `
        <section>
          <h2>Formulário</h2>
          <form id="meuForm" novalidate>
            <label>Nome
              <input type="text" id="nome" required minlength="2" />
            </label>
            <label>Email
              <input type="email" id="email" required />
            </label>
            <button type="submit">Enviar</button>
          </form>
          <div id="mensagem"></div>
        </section>
      `;
      const form = document.getElementById('meuForm');
      form.addEventListener('submit', onSubmit);
    }

    function onSubmit(e){
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('mensagem');
      msg.innerHTML = '';

      if(!nome || nome.length < 2){
        msg.innerHTML = '<p class="msg-error">Nome inválido. Digite ao menos 2 caracteres.</p>';
        return;
      }
      if(!validateEmail(email)){
        msg.innerHTML = '<p class="msg-error">Email inválido.</p>';
        return;
      }

      // salvar usando o model
      addUsuario({ nome, email });
      msg.innerHTML = '<p class="msg-success">Dados enviados com sucesso!</p>';
      // reset form
      document.getElementById('meuForm').reset();
    }

    function validateEmail(email){
      // regex simples para validação
      const re = /^\S+@\S+\.\S+$/;
      return re.test(email);
    }

    function escapeHtml(str){
      return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m] || m));
    }

    // inicializa com home
    showHome();
