import { supabase } from './supabase.js'

const loginForm = document.getElementById('loginForm')

if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault()

        const email = document.getElementById('email').value.trim()
        const password = document.getElementById('password').value
        const message = document.getElementById('message')

        message.textContent = 'Signing in...'

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            })

            if (error) throw error

            const { data: teacher, error: teacherError } = await supabase
                .from('teachers')
                .select('teacher_id')
                .eq('auth_id', data.user.id)
                .maybeSingle()

            if (teacherError) throw teacherError

            if (!teacher) {
                await supabase.auth.signOut()
                throw new Error('You are not registered as a teacher.')
            }

            window.location.href = 'dashboard.html'

        } catch (error) {
            message.textContent = error.message
            message.style.color = 'red'
        }
    })
}
