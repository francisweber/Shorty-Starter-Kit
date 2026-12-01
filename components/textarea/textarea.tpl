{% set describedBy = [] %}
{% if data.help is defined %}{% set describedBy = describedBy|merge([data.id ~ '-help']) %}{% endif %}
{% if data.error is defined %}{% set describedBy = describedBy|merge([data.id ~ '-error']) %}{% endif %}
<div class="sk-field">
    <label class="sk-field__label" for="{{ data.id }}">{{ data.label }}</label>
    <textarea class="sk-field__control sk-textarea" rows="{{ data.rows|default(4) }}" id="{{ data.id }}" name="{{ data.name }}"{% if data.required|default(false) %} required{% endif %}{% if data.disabled|default(false) %} disabled{% endif %}{% if data.invalid|default(false) or data.error is defined %} aria-invalid="true"{% endif %}{% if describedBy %} aria-describedby="{{ describedBy|join(' ') }}"{% endif %}{% if data.placeholder is defined %} placeholder="{{ data.placeholder }}"{% endif %}{% if data.readonly|default(false) %} readonly{% endif %}>{{ data.value|default('') }}</textarea>
    {% if data.help is defined %}<p class="sk-field__help" id="{{ data.id }}-help">{{ data.help }}</p>{% endif %}
    {% if data.error is defined %}<p class="sk-field__error" id="{{ data.id }}-error">{{ data.error }}</p>{% endif %}
</div>
