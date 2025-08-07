let abaAtual = 'todas';

function adicionarTarefa() {
    const entradaTarefa = document.getElementById('entradaTarefa');
    const textoDaTarefa = entradaTarefa.value
    
    
      const novaTarefa = document.createElement('li');
      novaTarefa.className = 'list-group-item d-flex justify-content-between align-items-center fade-in';
      
      const container = document.createElement('div');
      container.className = 'd-flex align-items-center w-100';
      
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'form-check-input me-3';
      checkbox.onchange = function() {
        textoSpan.classList.toggle('concluida', this.checked);
        atualizarLista();
      };
      
      const textoSpan = document.createElement('span');
      textoSpan.className = 'flex-grow-1';
      textoSpan.textContent = textoDaTarefa;
      
      const btnRemover = document.createElement('button');
      btnRemover.className = 'btn btn-outline-danger btn-sm';
      btnRemover.textContent = 'Remover';
      btnRemover.onclick = function() {
        novaTarefa.classList.add('fade-out');
        novaTarefa.remove()
      };

      container.appendChild(checkbox);
      container.appendChild(textoSpan);
      
      novaTarefa.appendChild(container);
      novaTarefa.appendChild(btnRemover);
      
      document.getElementById('listaTarefas').appendChild(novaTarefa);
      
      entradaTarefa.value = '';
      entradaTarefa.focus();
    
  }

  function limparConcluidas() {
    const itens = document.querySelectorAll('#listaTarefas li');
    
    itens.forEach(item => {
      const textoSpan = item.querySelector('span');
      if (textoSpan && textoSpan.classList.contains('concluida')) {
        item.classList.add('fade-out');
        item.remove()
      }
    });
  }