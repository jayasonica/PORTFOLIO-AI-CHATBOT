
const projectsData = [
  {
    id: 1,
    title: 'RAG-Based Document Question Answering System',
    subtitle:
      'Interactive document understanding and question answering using Retrieval-Augmented Generation',

    description:
      'A document-based question answering application that allows users to upload PDF documents and ask questions about their content. It retrieves relevant information and generates contextual answers using a Large Language Model.',

    problem:
      'Manually searching lengthy PDF documents to find specific information can be time-consuming and inefficient.',

    solution:
      'Developed a RAG-based application that combines semantic search, keyword retrieval, reranking, and LLM-based answer generation.',

    role: 'AI/ML and Backend Developer',

    technologies: [
      'Python',
      'FastAPI',
      'FAISS',
      'Sentence Transformers',
      'BM25',
      'Cross-Encoder',
      'Ollama',
      'SQLite'
    ],

    features: [
      'User-uploaded PDF document processing',
      'PDF text extraction and preprocessing',
      'Intelligent text chunking',
      'Semantic vector embedding generation',
      'FAISS-based similarity search',
      'BM25 keyword-based retrieval',
      'Hybrid document retrieval',
      'Cross-Encoder reranking',
      'Interactive question answering',
      'Context-aware answer generation using an LLM'
    ],

    workflow: [
      'Document Upload',
      'Text Extraction',
      'Text Processing',
      'Embedding Generation',
      'FAISS and BM25 Retrieval',
      'Cross-Encoder Reranking',
      'Question Answering',
      'LLM Answer Generation'
    ],

    focus:
      'Combining semantic and keyword-based retrieval with reranking to generate context-aware answers grounded in user-uploaded documents.',

    category: 'Generative AI'
  },

  {
    id: 2,
    title: 'AI Customer Intelligence System',
    subtitle:
      'Customer review sentiment analysis using Natural Language Processing and Machine Learning',

    description:
      'An AI-based system that accepts individual customer reviews and analyzes their sentiment using Natural Language Processing and Machine Learning techniques.',

    problem:
      'Businesses receive customer feedback regularly and need an efficient way to understand whether individual reviews express positive, negative, or neutral opinions.',

    solution:
      'Developed a customer review analysis system using text preprocessing, TF-IDF feature extraction, and Logistic Regression-based sentiment classification.',

    role: 'AI/ML Developer',

    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TF-IDF',
      'Logistic Regression',
      'BERT',
      'NLP'
    ],

    features: [
      'Customer review input and processing',
      'Text preprocessing',
      'Natural Language Processing',
      'Individual review sentiment analysis',
      'Positive sentiment detection',
      'Negative sentiment detection',
      'Neutral sentiment detection',
      'TF-IDF feature extraction',
      'Logistic Regression-based classification',
      'BERT-based Named Entity Recognition'
    ],

    workflow: [
      'Review Input',
      'Text Preprocessing',
      'TF-IDF Feature Extraction',
      'Sentiment Classification',
      'Positive, Negative, or Neutral Output',
      'BERT-based Entity Recognition'
    ],

    focus:
      'Processing unstructured customer feedback, classifying individual reviews, and extracting meaningful information using NLP and Machine Learning.',

    category: 'Machine Learning'
  },

  {
    id: 3,
    title: 'Trackora',
    subtitle:
      'Karaoke track storage and management application for audio and video files',

    description:
      'A karaoke media management application designed to store, organize, and manage karaoke tracks in both audio and video formats.',

    problem:
      'Managing karaoke tracks in different formats can become difficult when audio and video files are stored separately without a dedicated organization system.',

    solution:
      'Developed Trackora to provide a centralized application for organizing and accessing karaoke audio and video collections.',

    role: 'Application Developer',

    technologies: [
      'Flutter',
      'Mobile Application Development',
      'Desktop Application Development'
    ],

    features: [
      'Karaoke track storage',
      'Audio file management',
      'Video file management',
      'Organizing karaoke media',
      'Managing audio and video collections',
      'Mobile and desktop application experience'
    ],

    workflow: [
      'Add Karaoke Tracks',
      'Store Audio and Video Files',
      'Organize Media',
      'Access and Manage Track Collections'
    ],

    focus:
      'Building a dedicated karaoke media management application supporting both audio and video tracks.',

    category: 'Application Development'
  }
];

export default projectsData;
