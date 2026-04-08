const promptInput = document.getElementById('promptInput');
const modelSelect = document.getElementById('modelSelect');
const ratioSelect = document.getElementById('ratioSelect');
const generateBtn = document.getElementById('generateBtn');
const resultContainer = document.getElementById('resultContainer');
const imageWrapper = document.getElementById('imageWrapper');
const statusMsg = document.getElementById('statusMsg');
const downloadLink = document.getElementById('downloadLink');
const seedDisplay = document.getElementById('seedDisplay');
const imageControls = document.getElementById('imageControls');

generateBtn.addEventListener('click', generateImage);

function generateImage() {
  const prompt = promptInput.value.trim();
  const model = modelSelect.value;
  const ratio = ratioSelect.value;
  
  if (!prompt) {
    alert("🏴‍☠️ يرجى كتابة وصف للكنز أولاً!");
    return;
  }

  // UI Setup
  generateBtn.disabled = true;
  generateBtn.classList.add('opacity-50', 'cursor-not-allowed');
  generateBtn.innerHTML = '🦜 جاري الإبحار...';
  
  statusMsg.classList.remove('hidden');
  resultContainer.classList.remove('hidden');
  imageControls.classList.add('opacity-0'); // Hide controls until loaded
  
  // Show loader
  imageWrapper.innerHTML = '<div class="loader"></div>';

  // Parse Dimensions
  const [width, height] = ratio.split('x');
  
  // Random Seed for variety
  const seed = Math.floor(Math.random() * 99999999);
  
  // Prepare Prompt
  const enhancedPrompt = encodeURIComponent(prompt);
  
  // Build URL (safe=false لإزالة القيود)
  let finalUrl = `https://image.pollinations.ai/prompt/${enhancedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true&safe=false`;
  
  if (model === 'flux') {
    finalUrl += '&model=flux';
  } else if (model === 'turbo') {
    finalUrl += '&model=turbo';
  } else if (model !== 'midjourney') {
    // For specific styles, append to prompt logic
    const styleText = model === 'anime' ? 'anime style' : '3d render style';
    finalUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ' ' + styleText)}?width=${width}&height=${height}&seed=${seed}&nologo=true&safe=false`;
  }

  // Create Image
  const img = new Image();
  img.crossOrigin = "Anonymous"; // Try to enable CORS for download if supported
  img.src = finalUrl;
  img.className = "w-full h-auto object-contain max-h-[80vh] shadow-lg fade-in";
  
  img.onload = () => {
    imageWrapper.innerHTML = '';
    imageWrapper.appendChild(img);
    
    // Update Controls
    seedDisplay.textContent = `SEED: ${seed}`;
    downloadLink.href = finalUrl;
    downloadLink.setAttribute('download', `pirate-gen-${seed}.jpg`);
    
    imageControls.classList.remove('opacity-0');
    
    resetBtn();
  };

  img.onerror = () => {
    imageWrapper.innerHTML = `
      <div class="text-red-400 p-8 text-center">
        <p class="text-4xl mb-2">☠️</p>
        <p>غرقت السفينة! (فشل التحميل)</p>
        <button onclick="generateImage()" class="mt-4 text-[#d4af37] underline">حاول مجدداً</button>
      </div>
    `;
    resetBtn();
  };
}

function resetBtn() {
  statusMsg.classList.add('hidden');
  generateBtn.disabled = false;
  generateBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  generateBtn.innerHTML = '🏴‍☠️ استخراج الكنز (توليد)';
}
