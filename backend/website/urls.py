from django.urls import path
from . import views   # <-- import views as a module

urlpatterns = [
    # Chatbot tracking APIs (for the chatbot to send data)
    path('api/chat/start_session/', views.start_chat_session, name='start_chat_session'),
    path('api/chat/track_message/', views.track_chat_message, name='track_chat_message'),
    
    path('api/chat/update_user_data/', views.update_chat_user_data, name='update_chat_user_data'),
    
    # Custom admin panel routes (for you to view data)
    path('chat-sessions/', views.chat_sessions_list, name='chat_sessions_list'),
    path('chat-sessions/<int:pk>/', views.chat_session_detail, name='chat_session_detail'),
    path('chat-sessions/<int:pk>/delete/', views.chat_session_delete, name='chat_session_delete'),

    
]
