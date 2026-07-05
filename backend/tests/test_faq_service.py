"""Tests for the FAQ Service."""

from app.services.faq_service import get_all_faqs, get_categories, get_faq_by_id, search_faqs


class TestFAQLoading:
    """Test FAQ data loading."""

    def test_loads_all_faqs(self):
        """Should load at least 10 FAQs."""
        faqs = get_all_faqs()
        assert len(faqs) >= 10

    def test_filter_by_category(self):
        """Should filter FAQs by category."""
        faqs = get_all_faqs(category="finanzas")
        assert len(faqs) >= 2
        for faq in faqs:
            assert faq["category"] == "finanzas"

    def test_filter_by_visa_type(self):
        """Should return FAQs for specific visa + general FAQs (visa_type=null)."""
        faqs = get_all_faqs(visa_type="chancenkarte")
        assert len(faqs) >= 5

    def test_get_categories(self):
        """Should return all available categories."""
        categories = get_categories()
        assert "finanzas" in categories
        assert "documentos" in categories
        assert "embajada" in categories

    def test_get_faq_by_id(self):
        """Should return a specific FAQ by ID."""
        faq = get_faq_by_id("faq_001")
        assert faq is not None
        assert "cuenta bloqueada" in faq["question"].lower()

    def test_nonexistent_faq_returns_none(self):
        """Should return None for unknown FAQ ID."""
        faq = get_faq_by_id("nonexistent_faq")
        assert faq is None


class TestFAQSearch:
    """Test FAQ search functionality."""

    def test_search_by_keyword(self):
        """Should find FAQs matching a keyword."""
        results = search_faqs("cuenta bloqueada")
        assert len(results) >= 2

    def test_search_is_case_insensitive(self):
        """Search should be case insensitive."""
        results_lower = search_faqs("chancenkarte")
        results_upper = search_faqs("Chancenkarte")
        assert len(results_lower) == len(results_upper)

    def test_search_no_results(self):
        """Should return empty list for no matches."""
        results = search_faqs("xyznonexistentterm123")
        assert results == []

    def test_search_finds_photo_faq(self):
        """Should find the photo FAQ when searching 'foto'."""
        results = search_faqs("foto")
        assert len(results) >= 1
        # The photo FAQ should be in results
        photo_found = any("foto" in r["question"].lower() or "foto" in r["answer"].lower() for r in results)
        assert photo_found

    def test_search_relevance_order(self):
        """Question matches should rank higher than answer-only matches."""
        results = search_faqs("Anmeldung")
        assert len(results) >= 1
        # First result should have Anmeldung in the question
        assert "anmeldung" in results[0]["question"].lower()
