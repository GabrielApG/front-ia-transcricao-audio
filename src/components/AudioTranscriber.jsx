import React, { useState } from 'react';
import './AudioTranscriber.css';

const AudioTranscriber = () => {
  const [file, setFile] = useState(null);
  const [language, setLanguage] = useState('pt');
  const [userId, setUserId] = useState('');
  const [useAdvancedDetection, setUseAdvancedDetection] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Verificar se é um arquivo de áudio
      const audioTypes = ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/mp3', 'audio/m4a', 'audio/webm'];
      if (audioTypes.includes(selectedFile.type) || selectedFile.name.includes('.opus')) {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Por favor, selecione um arquivo de áudio válido.');
        setFile(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError('Por favor, selecione um arquivo de áudio.');
      return;
    }

    if (!userId.trim()) {
      setError('Por favor, insira um ID de usuário.');
      return;
    }

    setIsLoading(true);
    setError('');
    setTranscription('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const url = `http://0.0.0.0:8000/api/v1/audio/transcribe?language=${language}&user_id=${userId}&use_advanced_detection=${useAdvancedDetection}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Referer': window.location.href,
          'User-Agent': navigator.userAgent,
          'DNT': '1'
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      setTranscription(result.transcription || JSON.stringify(result, null, 2));
    } catch (err) {
      setError(`Erro ao transcrever áudio: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = () => {
    setFile(null);
    setTranscription('');
    setError('');
    setUserId('');
  };

  return (
    <div className="audio-transcriber">
      <div className="transcriber-container">
        <div className="upload-section">
          <h2>Upload de Áudio</h2>

          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label htmlFor="audio-file" className="file-label">
                <div className="file-upload-area">
                  <div className="upload-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="upload-text">
                    {file ? file.name : 'Clique para selecionar um arquivo de áudio'}
                  </p>
                  <p className="upload-hint">
                    Formatos suportados: MP3, WAV, OGG, OPUS, M4A, WEBM
                  </p>
                </div>
                <input
                  type="file"
                  id="audio-file"
                  accept="audio/*,.opus"
                  onChange={handleFileChange}
                  className="file-input"
                />
              </label>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="language">Idioma:</label>
                <select
                  id="language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="form-select"
                >
                  <option value="pt">Português</option>
                  <option value="en">Inglês</option>
                  <option value="es">Espanhol</option>
                  <option value="fr">Francês</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="userId">ID do Usuário:</label>
                <input
                  type="text"
                  id="userId"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Digite seu ID"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={useAdvancedDetection}
                  onChange={(e) => setUseAdvancedDetection(e.target.checked)}
                  className="checkbox-input"
                />
                <span className="checkbox-text">Usar detecção avançada</span>
              </label>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={isLoading || !file}
                className="submit-btn"
              >
                {isLoading ? 'Transcrevendo...' : 'Transcrever Áudio'}
              </button>

              <button
                type="button"
                onClick={clearAll}
                className="clear-btn"
              >
                Limpar
              </button>
            </div>
          </form>
        </div>

        {error && (
          <div className="error-message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2"/>
              <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2"/>
            </svg>
            {error}
          </div>
        )}

        {transcription && (
          <div className="result-section">
            <h3>Resultado da Transcrição</h3>
            <div className="transcription-result">
              <pre>{transcription}</pre>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(transcription)}
              className="copy-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M5 15H4C3.46957 15 2.96086 14.7893 2.58579 14.4142C2.21071 14.0391 2 13.5304 2 13V4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H13C13.5304 2 14.0391 2.21071 14.4142 2.58579C14.7893 2.96086 15 3.46957 15 4V5" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Copiar Texto
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioTranscriber;
